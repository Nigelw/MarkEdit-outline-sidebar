import { MarkEdit } from 'markedit-api';
import { EditorView } from '@codemirror/view';

import { loadSettings, mergeSettingsFile } from './src/settings';
import { readSettings } from './src/settingsFile';
import { OutlineSidebar } from './src/sidebar';
import { installMenu } from './src/menu';
import { installToolbar } from './src/toolbar';

const settings = loadSettings();
const sidebar = new OutlineSidebar(settings);

installMenu(settings, sidebar);
installToolbar(() => sidebar.toggle());

// MarkEdit.userSettings holds settings.json as it was when the app launched, and
// MarkEdit loads each window's editor (and this script) ahead of time, before
// the window opens. So read the file itself: once before the sidebar is first
// shown, and again whenever the window gains focus. Focus covers a new window
// opened after a change, a change made in another window, and a hand edit.
// If the file can't be read or parsed, keep the current values.
let settingsSyncGeneration = 0;
async function syncSettingsFromFile(): Promise<void> {
  const generation = ++settingsSyncGeneration;
  let file: Record<string, unknown> | undefined;
  try {
    file = await readSettings();
  } catch {
    return;
  }
  // A newer read started while this one was pending; let it win.
  if (file === undefined || generation !== settingsSyncGeneration) {
    return;
  }

  const { position, highlightMode } = settings;
  mergeSettingsFile(settings, file);
  if (settings.position !== position || settings.highlightMode !== highlightMode) {
    sidebar.applySettings(settings, position);
  }
}

window.addEventListener('focus', () => void syncSettingsFromFile());

// Don't hold up the first mount for more than a second if the read stalls; a
// late result is still applied to the mounted sidebar.
const SETTINGS_FILE_TIMEOUT_MS = 1000;
const initialSettingsSync = Promise.race([
  syncSettingsFromFile(),
  new Promise<void>((resolve) => setTimeout(resolve, SETTINGS_FILE_TIMEOUT_MS)),
]);

// Keep the outline in sync with the document. Rebuilding the table of contents
// requires a syntax-tree walk, so it is debounced on edits. Cursor moves only
// matter in "follows insertion point" mode; the sidebar ignores them otherwise
// (in the default "follows scroll" mode the highlight is driven by scroll events).
let rebuildTimer: ReturnType<typeof setTimeout> | undefined;
MarkEdit.addExtension(
  EditorView.updateListener.of((update) => {
    if (update.docChanged) {
      if (rebuildTimer !== undefined) {
        clearTimeout(rebuildTimer);
      }
      rebuildTimer = setTimeout(() => {
        rebuildTimer = undefined;
        sidebar.refresh();
      }, 250);
    } else if (update.selectionSet) {
      sidebar.onSelectionChange();
    }
  }),
);

let started = false;
let readyEditor: EditorView | undefined;
function start(editor: EditorView): void {
  if (readyEditor === editor) {
    return;
  }
  readyEditor = editor;

  // A document reload replaces the EditorView without dispatching a docChanged
  // transaction on the old view. Discard that document's pending refresh and
  // rebuild from the replacement view when the sidebar is open.
  if (rebuildTimer !== undefined) {
    clearTimeout(rebuildTimer);
    rebuildTimer = undefined;
  }

  if (started) {
    sidebar.refresh();
    return;
  }

  started = true;
  void initialSettingsSync.then(() => {
    sidebar.mount();
    if (sidebar.shouldStartOpen()) {
      sidebar.open();
    }
  });
}

MarkEdit.onEditorReady((editor) => start(editor));

// If the editor is already initialized when this script loads, start immediately
// (onEditorReady may not fire again for an already-ready editor).
try {
  if (MarkEdit.editorView !== undefined) {
    start(MarkEdit.editorView);
  }
} catch {
  // editorView not ready yet; onEditorReady will handle it.
}
