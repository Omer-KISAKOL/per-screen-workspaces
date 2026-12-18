# Per-Screen Workspaces

**Independent workspaces on every monitor for GNOME Shell, like macOS Spaces.**

By default, GNOME has one active workspace shared by all screens: switching on one screen switches them all. With this extension, each monitor has its own workspaces and switches on its own.

![Independent workspaces on every screen](media/screenshot.png)

### Each screen switches on its own
![Switching spaces on one screen at a time](media/switch.gif)

### Maximize = its own space (like the macOS green button)
![A maximized window gets its own space](media/maximize.gif)

### Add, remove and reorder spaces per screen
![Adding and removing spaces on one screen](media/spaces.gif)

> This is a modified copy of [slim8/per-screen-workspaces](https://github.com/slim8/per-screen-workspaces) updated for GNOME Shell 49–51 (Wayland). See [INSTALL.md](INSTALL.md) for install steps (Turkish).

## Features

- A separate list of spaces on every monitor. Each monitor can add and remove spaces on its own, and the count is remembered.
- A top bar with a spaces indicator on every monitor:
  - scroll: switch
  - click: go to that space
  - drag: reorder
  - right click: remove
  - `+`: add a space
- Maximizing or fullscreening a window opens it in its own space right after the current one, like the macOS green button. Restoring or closing the window returns you to where you were.
- Small windows opened over a maximized or fullscreen app stay in that space instead of being thrown to another one (setting `windows-in-owned-spaces`; turn it off for the strict macOS behaviour where a maximized space holds only its owner).
- Three-finger swipe, `Ctrl+Alt+Left/Right` and `Super+PgUp/PgDn` switch only the screen under the pointer.
- Optional (off by default): hold `Super` and use the mouse wheel anywhere on screen to switch the space on the monitor under the pointer. Enable it in the extension's settings window (Extensions app → Per-Screen Workspaces → Settings) or with `gsettings ... set org.gnome.shell.extensions.per-screen-workspaces scroll-modifier 'super'`. `scroll-reverse` flips the direction.
- A settings window (Extensions app) for the wheel shortcut and its direction, top bars, default space count, maximize behaviour and logging.
- `Ctrl+Alt+=` adds a space and `Ctrl+Alt+-` removes the current one.

## How it works

Only two real workspaces are used: a "stage" (always active) and a "parking" workspace where hidden windows wait. Each window is tagged with a space. Switching a space on one monitor only moves that monitor's windows, so the real active workspace never changes.

While enabled, the extension sets `dynamic-workspaces=false`, `workspaces-only-on-primary=false` and `num-workspaces=2`. Your previous values are restored when it is disabled.

## Compatibility

GNOME Shell 46–51 (Mutter 49+ removed `Meta.Window.get_maximized()`; a feature-detected compatibility layer handles both APIs). Developed and checked against GNOME Shell / Mutter 51.2 sources.

## Install

Clone this fork straight into the extensions folder, compile the schema, then log out and back in (required on Wayland):

```sh
git clone https://github.com/Omer-KISAKOL/per-screen-workspaces.git \
  ~/.local/share/gnome-shell/extensions/per-screen-workspaces@odin
glib-compile-schemas ~/.local/share/gnome-shell/extensions/per-screen-workspaces@odin/schemas
# log out and back in, then:
gnome-extensions enable per-screen-workspaces@odin
```

`glib-compile-schemas` comes from `glib2-devel` (Fedora) or `libglib2.0-dev-bin` (Ubuntu/Debian).
If you installed the original version from extensions.gnome.org, remove it first: `gnome-extensions uninstall per-screen-workspaces@odin`.

Check it loaded: `gnome-extensions info per-screen-workspaces@odin` should show `State: ACTIVE`.

Update later: `git -C ~/.local/share/gnome-shell/extensions/per-screen-workspaces@odin pull && glib-compile-schemas ~/.local/share/gnome-shell/extensions/per-screen-workspaces@odin/schemas`, then log out and back in. Details: [INSTALL.md](INSTALL.md).

Uninstall: `gnome-extensions disable per-screen-workspaces@odin && gnome-extensions uninstall per-screen-workspaces@odin`

More details (shortcuts, settings, troubleshooting): [INSTALL.md](INSTALL.md) (Turkish).

## License

GPL-2.0-or-later. Original work by slim8; modified for GNOME 49–51.
