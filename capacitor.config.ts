import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.FindMyseat.com',
  appName: 'FindMySeat',
  server: {
    url: 'https://get-your-seat.vercel.app',
    cleartext: true, // only needed for HTTP; harmless with HTTPS
  },
};

export default config;
