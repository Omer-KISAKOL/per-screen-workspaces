import Adw from 'gi://Adw';
import Gio from 'gi://Gio';
import Gtk from 'gi://Gtk';

import {ExtensionPreferences} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

// Order matches the 'scroll-modifier' choices in the schema.
const SCROLL_CHOICES = [
    ['none', 'Off'],
    ['super', 'Super + mouse wheel'],
];

export default class PerScreenWorkspacesPrefs extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();
        window._settings = settings;  // keep the settings object alive with the window
        window.set_default_size(560, 640);

        const page = new Adw.PreferencesPage({
            title: 'General',
            icon_name: 'preferences-system-symbolic',
        });
        window.add(page);

        // --- Mouse wheel -----------------------------------------------------
        const wheel = new Adw.PreferencesGroup({
            title: 'Mouse wheel',
            description: 'Hold Super and scroll anywhere to switch spaces on the monitor under the pointer. A plain wheel is never touched.',
        });
        page.add(wheel);

        const combo = new Adw.ComboRow({
            title: 'Switch spaces with',
            model: Gtk.StringList.new(SCROLL_CHOICES.map(([, label]) => label)),
        });
        const syncCombo = () => {
            const i = SCROLL_CHOICES.findIndex(([v]) => v === settings.get_string('scroll-modifier'));
            if (i >= 0 && combo.selected !== i)
                combo.selected = i;
        };
        syncCombo();
        combo.connect('notify::selected', () => {
            const choice = SCROLL_CHOICES[combo.selected];
            if (choice && settings.get_string('scroll-modifier') !== choice[0])
                settings.set_string('scroll-modifier', choice[0]);
        });
        settings.connect('changed::scroll-modifier', syncCombo);
        wheel.add(combo);

        const reverse = new Adw.SwitchRow({
            title: 'Reverse scroll direction',
            subtitle: 'Default: wheel down goes to the next space. Also applies to scrolling over the top bar indicator.',
        });
        settings.bind('scroll-reverse', reverse, 'active', Gio.SettingsBindFlags.DEFAULT);
        wheel.add(reverse);

        // --- Monitors --------------------------------------------------------
        const monitors = new Adw.PreferencesGroup({title: 'Monitors'});
        page.add(monitors);

        const bars = new Adw.SwitchRow({
            title: 'Top bar on every monitor',
            subtitle: 'When off, the spaces of all monitors are shown together in the primary monitor’s top bar.',
        });
        settings.bind('panel-on-all-monitors', bars, 'active', Gio.SettingsBindFlags.DEFAULT);
        monitors.add(bars);

        const count = new Adw.SpinRow({
            title: 'Spaces on a new monitor',
            subtitle: 'How many spaces a monitor gets the first time it is seen.',
            adjustment: new Gtk.Adjustment({lower: 1, upper: 16, step_increment: 1, page_increment: 1}),
        });
        settings.bind('default-spaces', count, 'value', Gio.SettingsBindFlags.DEFAULT);
        monitors.add(count);

        // --- Windows ---------------------------------------------------------
        const windows = new Adw.PreferencesGroup({title: 'Windows'});
        page.add(windows);

        const maximize = new Adw.SwitchRow({
            title: 'Maximize opens a new space',
            subtitle: 'Like the macOS green button. Fullscreen windows always get their own space.',
        });
        settings.bind('maximize-to-new-space', maximize, 'active', Gio.SettingsBindFlags.DEFAULT);
        windows.add(maximize);

        const owned = new Adw.SwitchRow({
            title: 'Other windows can stay in a maximized/fullscreen space',
            subtitle: 'On: a window opened over a maximized app stays there. Off (macOS style): it is moved to a normal space and the screen follows it.',
        });
        settings.bind('windows-in-owned-spaces', owned, 'active', Gio.SettingsBindFlags.DEFAULT);
        windows.add(owned);

        // --- Troubleshooting -------------------------------------------------
        const debug = new Adw.PreferencesGroup({title: 'Troubleshooting'});
        page.add(debug);

        const log = new Adw.SwitchRow({
            title: 'Verbose log',
            subtitle: 'Log every space switch to ~/.local/state/per-screen-workspaces/extension.log',
        });
        settings.bind('debug-log', log, 'active', Gio.SettingsBindFlags.DEFAULT);
        debug.add(log);
    }
}
