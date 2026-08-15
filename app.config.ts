import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => {
  return {
    ...config,
    name: 'Daman World',
    slug: 'daman-world',
    version: '1.0.0',
    orientation: 'portrait',
    scheme: 'damanworld',
    icon: './assets/app-icon.jpg',
    userInterfaceStyle: 'automatic',
    ios: {
      icon: './assets/app-icon.jpg'
    },
    android: {
      package: 'com.damanworld.app',
      adaptiveIcon: {
        backgroundColor: '#E6F4FE',
        foregroundImage: './assets/app-icon.jpg',
        backgroundImage: './assets/images/android-icon-background.png',
        monochromeImage: './assets/images/android-icon-monochrome.png'
      },
      predictiveBackGestureEnabled: false
    },
    web: {
      output: 'static',
      favicon: './assets/images/favicon.png'
    },
    plugins: [
      'expo-router',
      [
        'expo-splash-screen',
        {
          backgroundColor: '#208AEF',
          image: './assets/images/splash-icon.png',
          imageWidth: 76
        }
      ]
    ],
    experiments: {
      typedRoutes: true,
      reactCompiler: true
    },
    extra: {
      eas: {
        // Replace with your actual project ID from EAS
        projectId: '3c32bfe1-584a-4de3-91fd-cded9c9d758e',
      },
    },
  };
};
