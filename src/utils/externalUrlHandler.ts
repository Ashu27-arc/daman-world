import { Linking, Platform } from 'react-native';

export const handleExternalUrl = (url: string): boolean => {
  if (!url) return false;

  // Let WebView handle normal http/https links
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return false;
  }

  // Handle intent schemes on Android
  if (Platform.OS === 'android' && url.startsWith('intent://')) {
    // Basic intent fallback handling - open in browser/app
    Linking.openURL(url).catch((err) => console.error('Failed to open intent URL:', err));
    return true;
  }

  // For mailto, tel, sms, etc.
  Linking.canOpenURL(url)
    .then((supported) => {
      if (supported) {
        return Linking.openURL(url);
      } else {
        console.warn(`Don't know how to open URI: ${url}`);
      }
    })
    .catch((err) => console.error('An error occurred', err));

  return true;
};
