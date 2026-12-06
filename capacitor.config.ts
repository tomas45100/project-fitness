import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.fitness',
  appName: 'FitnessApp',
  webDir: 'www',
  plugins: {
    StatusBar: {
      overlaysWebView: false,
      backgroundColor: '#16a34a',
      style: 'DARK',
    },
  },
};

export default config;