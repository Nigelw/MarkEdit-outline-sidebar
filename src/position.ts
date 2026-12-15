import { MarkEdit } from 'markedit-api';
import { SETTINGS_NAMESPACE } from './constants';
import { mergeSettingsFile } from './settings';
import { readSettings, writeSettings } from './settingsFile';
import type { OutlineSettings, Position } from './settings';
import type { OutlineSidebar } from './sidebar';

/**
 * Change which edge the sidebar is docked to by editing `settings.json`, then
 * apply the validated value to this window immediately. Windows opened later
 * read the file at startup (see `main.ts`).
 */
export async function setSidebarPosition(
  position: Position,
  settings: OutlineSettings,
  sidebar: OutlineSidebar,
): Promise<void> {
  const active = settings.position;

  const parsed = await readSettings();
  if (parsed === undefined) {
    await MarkEdit.showAlert({
      title: "Couldn't update settings.json",
      message:
        "Your settings.json couldn't be parsed as JSON, so it was left untouched.\n\n" +
        `Set "position": "${position}" under "${SETTINGS_NAMESPACE}" yourself.`,
      buttons: ['OK'],
    });
    return;
  }

  const existing =
    typeof parsed[SETTINGS_NAMESPACE] === 'object' && parsed[SETTINGS_NAMESPACE] !== null
      ? (parsed[SETTINGS_NAMESPACE] as Record<string, unknown>)
      : {};
  parsed[SETTINGS_NAMESPACE] = { ...existing, position };

  const ok = await writeSettings(parsed);
  if (!ok) {
    await MarkEdit.showAlert({
      title: 'Failed to write settings.json',
      message:
        'Could not write settings.json. Check permissions in the MarkEdit Documents folder, ' +
        `or set "position": "${position}" under "${SETTINGS_NAMESPACE}" manually.`,
      buttons: ['OK'],
    });
    return;
  }

  mergeSettingsFile(settings, parsed);
  sidebar.applySettings(settings, active);
}
