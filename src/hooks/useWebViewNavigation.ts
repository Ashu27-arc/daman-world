import { useEffect, useCallback, useRef } from 'react';
import { BackHandler } from 'react-native';
import WebView from 'react-native-webview';

export const useWebViewNavigation = (canGoBack: boolean) => {
  const webViewRef = useRef<WebView>(null);

  const onAndroidBackPress = useCallback(() => {
    if (canGoBack && webViewRef.current) {
      webViewRef.current.goBack();
      return true; // Prevent default behavior (exit app)
    }
    return false; // Let default behavior happen (exit app)
  }, [canGoBack]);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', onAndroidBackPress);
    return () => {
      subscription.remove();
    };
  }, [onAndroidBackPress]);

  return { webViewRef };
};
