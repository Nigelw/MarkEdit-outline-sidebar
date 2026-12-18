# Changelog

## 1.3.4 (2026-12-18)

### Improved

- On MarkEdit 1.38 and later, the Outline button appears in the toolbar automatically. If you already configured it, your existing icon and placement are preserved.

## 1.3.3 (2026-12-14)

### Fixed

- New windows now use the sidebar position and highlight mode you last chose, without restarting MarkEdit.

## 1.3.2 (2026-08-07)

### Improved

- The outline now refreshes when an open document is updated outside MarkEdit.

## 1.3.1 (2026-08-06)

### Improved

- Long outline titles now use middle truncation.
- Tooltips now only appear for outline titles that are truncated.

## 1.3.0 (2026-07-31)

### Improved

- Internal updater removed in favor of centralized updates through MarkEdit’s Extension Manager.

## 1.2.3 (2026-07-24)

### Fixed

- Fixed an issue where clicking on the first heading in some documents wouldn’t scroll the view in edit mode.
- In side-by-side mode, the highlighted outline item no longer jumps around after you finish scrolling the preview pane.

## 1.2.2 (2026-07-24)

### Improved

- The highlighted item background is now based on the macOS accent color.

### Fixed

- Clicking a heading located near the bottom of a document in preview mode now keeps that heading highlighted.

## 1.2.1 (2026-07-22)

### New

- Adds a menu item for opening the release notes on GitHub.

## 1.2.0 (2026-07-19)

### New

- Added support for Bidirectional Preview Sync extension: https://github.com/Nigelw/MarkEdit-bidirectional-preview-sync

### Improved

- Added truncation notice when outline sidebar can’t show all headings in very large documents.

### Fixed

- "Highlight Follows Insertion Point” mode works consistently across Edit and Preview views. (Preview mode used to always follow scroll.)
- Clicking outline items now always uses smooth scrolling in Preview mode. (Behavior used to vary depending on scroll sync settings.)

## 1.1.2 (2026-07-19)

### Improved

- Switching the sidebar layout between the left and right sides now occurs immediately without requiring a relaunch of MarkEdit.

## 1.1.1 (2026-07-18)

### Improved

- Automatic update checks now run at most once a week instead of once a day.

## 1.1.0 (2026-07-18)

### New

- The highlighted outline item now tracks your scroll position by default, in both edit and preview modes.
- Added a setting in the extension menu to choose whether the outline follows scroll position (new default) or insertion point (old behavior).

## 1.0.2 (2026-07-18)

### New

- A GitHub project link in the *Extensions → Outline Sidebar* menu.

### Fixed

- Clicking a heading now centers it correctly when MarkEdit's typewriter mode ("keep caret in the middle") is enabled, instead of scrolling to the wrong spot.
- The sidebar now picks up the right colors when switching between light and dark mode with theme extensions that repaint after a short delay (e.g. Basic theme).

## 1.0.1 (2026-07-17)

### Improved

- Updates now install from GitHub release downloads.

## 1.0.0 (2026-07-17)

### New

- Initial release: a persistent table-of-contents **sidebar** for MarkEdit, turning the built-in Table of Contents popover into a panel you can keep open
- Lists every heading (`#`–`######`, ATX and Setext), indented by level, with the current section highlighted as you move the caret
- Click a heading to navigate
  - In edit mode, scrolls the editor and moves the caret to the heading
  - In preview and side-by-side modes, scrolls the rendered preview to the matching heading and briefly highlights it
- Live updates: the outline rebuilds as you type (debounced) and re-highlights as you move around
- Multiple ways to toggle
  - Keyboard shortcut (⇧⌘L by default, configurable)
  - Extensions menu command
  - Optional native macOS toolbar button, added/removed for you via the menu
- Dock the sidebar to the left or right edge, remembered in `settings.json`
- Resizable width via the draggable divider, remembered between launches
- Remembers whether it was open or closed on the next launch (configurable)
- Theme-aware: reads colors from the live editor theme to match MarkEdit's light, dark, and custom themes
- In-app auto-updater: checks GitHub for newer releases on launch and offers to install them
  - Configurable behavior: automatic, notify (default), or never
  - Also available on demand via *Extensions → Outline Sidebar → Check for Updates…*
