import { MarkEdit } from 'markedit-api';
import { TOGGLE_ACTION_TITLE } from './constants';
import { readSettings, writeSettings } from './settingsFile';

const TOOLBAR_KEY = 'editor.customToolbarItems';
const TOOLBAR_TITLE = 'Outline';
const TOOLBAR_ICON = 'list.bullet.rectangle.portrait';

interface LegacyToolbarItem {
  title: string;
  icon: string;
  actionName: string;
}

// The pinned API declarations predate MarkEdit 1.38. The host provides this
// method at runtime, so keep it optional for older versions.
interface NativeToolbarButton {
  id: string;
  type: 'button';
  title: string;
  icon: string;
  initialPlacement: 'toolbar';
  action: () => void;
}

const toolbarAPI = MarkEdit as typeof MarkEdit & {
  addToolbarItem?: (item: NativeToolbarButton) => void;
};

export const supportsNativeToolbar = typeof toolbarAPI.addToolbarItem === 'function';

export function installToolbar(toggle: () => void): void {
  if (typeof toolbarAPI.addToolbarItem !== 'function') {
    return;
  }

  // MarkEdit reads legacy toolbar entries at launch too. Keep the existing
  // button and its saved placement when a user already configured one.
  const existing = MarkEdit.userSettings[TOOLBAR_KEY];
  if (Array.isArray(existing) && existing.some(isOurItem)) {
    return;
  }

  toolbarAPI.addToolbarItem({
    id: 'markedit-outline-sidebar.toggle',
    type: 'button',
    title: TOOLBAR_TITLE,
    icon: TOOLBAR_ICON,
    initialPlacement: 'toolbar',
    action: toggle,
  });
}

function toolbarItemFor(): LegacyToolbarItem {
  return {
    title: TOOLBAR_TITLE,
    icon: TOOLBAR_ICON,
    actionName: TOGGLE_ACTION_TITLE,
  };
}

function isOurItem(value: unknown): boolean {
  return (
    typeof value === 'object' &&
    value !== null &&
    (value as { actionName?: unknown }).actionName === TOGGLE_ACTION_TITLE
  );
}

async function unparseableAlert(item: LegacyToolbarItem): Promise<void> {
  await MarkEdit.showAlert({
    title: "Couldn't update settings.json automatically",
    message:
      "Your settings.json couldn't be parsed as JSON, so it was left untouched.\n\n" +
      `Add this object to the "${TOOLBAR_KEY}" array yourself:\n\n${JSON.stringify(item)}`,
    buttons: ['OK'],
  });
}

export async function addToolbarItem(): Promise<void> {
  const item = toolbarItemFor();
  const parsed = await readSettings();
  if (parsed === undefined) {
    await unparseableAlert(item);
    return;
  }

  const existing = Array.isArray(parsed[TOOLBAR_KEY]) ? (parsed[TOOLBAR_KEY] as unknown[]) : [];
  if (existing.some(isOurItem)) {
    await MarkEdit.showAlert({
      title: 'Toolbar button already configured',
      message:
        'A toolbar toggle for the Outline Sidebar is already in your settings.json.\n\n' +
        'If you don’t see it, restart MarkEdit and add it via View → Customize Toolbar….',
      buttons: ['OK'],
    });
    return;
  }

  parsed[TOOLBAR_KEY] = [...existing, item];
  const ok = await writeSettings(parsed);
  await MarkEdit.showAlert({
    title: ok ? 'Toolbar button added' : 'Failed to write settings.json',
    message: ok
      ? 'Restart MarkEdit, then drag the “Outline” item into the toolbar via ' +
        'View → Customize Toolbar…. Clicking it toggles the sidebar.'
      : 'Could not write settings.json. Check permissions in the MarkEdit Documents folder, ' +
        `or add this item to "${TOOLBAR_KEY}" manually:\n\n${JSON.stringify(item)}`,
    buttons: ['OK'],
  });
}

export async function removeToolbarItem(): Promise<void> {
  const parsed = await readSettings();
  if (parsed === undefined) {
    await unparseableAlert(toolbarItemFor());
    return;
  }

  const existing = Array.isArray(parsed[TOOLBAR_KEY]) ? (parsed[TOOLBAR_KEY] as unknown[]) : [];
  const filtered = existing.filter((item) => !isOurItem(item));
  if (filtered.length === existing.length) {
    await MarkEdit.showAlert({
      title: 'Nothing to remove',
      message: 'No Outline Sidebar toolbar item was found in settings.json.',
      buttons: ['OK'],
    });
    return;
  }

  if (filtered.length === 0) {
    delete parsed[TOOLBAR_KEY];
  } else {
    parsed[TOOLBAR_KEY] = filtered;
  }

  const ok = await writeSettings(parsed);
  await MarkEdit.showAlert({
    title: ok ? 'Toolbar button removed' : 'Failed to write settings.json',
    message: ok
      ? 'Restart MarkEdit to apply. You can also remove it from the toolbar via ' +
        'View → Customize Toolbar….'
      : 'Could not write settings.json.',
    buttons: ['OK'],
  });
}
