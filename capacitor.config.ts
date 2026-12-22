import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.learnwithbrotes.aulaviva',
  appName: 'AulaViva',
  webDir: 'dist',
  plugins: {
    CapacitorHttp: { enabled: false },
    FirebaseAuthentication: {
      skipNativeAuth: true,
      providers: ['google.com']
    }
  }
};

export default config;


