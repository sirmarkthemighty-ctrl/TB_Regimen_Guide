module.exports = {
  darkMode: 'class', // dark: variants (the shared Donate button) follow the app theme switch, not the device setting
  presets: [require('../shared/bedside-ui/tailwind.preset.js')],
  content: [__dirname + '/*.{js,jsx,html}'],
};
