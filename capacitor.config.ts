import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.inkprint.3de10da9eaae40b8b551ad0028bd363b',
  appName: 'ink-print-stationery',
  webDir: 'dist',
  server: {
    url: 'https://3de10da9-eaae-40b8-b551-ad0028bd363b.inkprintproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    StatusBar: {
      style: 'light',
      backgroundColor: '#6D28D9'
    },
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#6D28D9',
      showSpinner: false
    }
  }
};

export default config;