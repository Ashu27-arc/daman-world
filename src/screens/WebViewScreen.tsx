import React, { useState, useCallback } from 'react';
import { View, StyleSheet, SafeAreaView, Platform, StatusBar } from 'react-native';
import { WebView, WebViewNavigation } from 'react-native-webview';
import { WEBSITE_URL } from '../constants/config';
import { ErrorScreen } from '../components/ErrorScreen';
import { useWebViewNavigation } from '../hooks/useWebViewNavigation';
import { handleExternalUrl } from '../utils/externalUrlHandler';
import { WebViewState } from '../types/webview';

export const WebViewScreen: React.FC = () => {
  const [canGoBack, setCanGoBack] = useState(false);
  const [webViewState, setWebViewState] = useState<WebViewState>({
    hasError: false,
    isLoading: true,
    key: 1, // Used to force a remount on retry
  });

  const { webViewRef } = useWebViewNavigation(canGoBack);

  const handleNavigationStateChange = useCallback((navState: WebViewNavigation) => {
    setCanGoBack(navState.canGoBack);
  }, []);

  const handleError = useCallback(() => {
    setWebViewState((prev) => ({ ...prev, hasError: true, isLoading: false }));
  }, []);

  const handleRetry = useCallback(() => {
    setWebViewState((prev) => ({
      ...prev,
      hasError: false,
      isLoading: true,
      key: prev.key + 1, // Force reload
    }));
  }, []);

  const handleShouldStartLoadWithRequest = useCallback((request: { url: string }) => {
    const isExternalHandled = handleExternalUrl(request.url);
    // If it's handled as an external intent/scheme, block WebView from trying to load it
    return !isExternalHandled;
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {webViewState.hasError ? (
        <ErrorScreen onRetry={handleRetry} />
      ) : (
        <View style={styles.webViewContainer}>
          <WebView
            key={webViewState.key}
            ref={webViewRef}
            source={{ uri: WEBSITE_URL }}
            style={styles.webview}
            javaScriptEnabled
            domStorageEnabled
            startInLoadingState
            sharedCookiesEnabled
            thirdPartyCookiesEnabled
            allowsBackForwardNavigationGestures
            pullToRefreshEnabled={true}
            onNavigationStateChange={handleNavigationStateChange}
            onError={handleError}
            onHttpError={(syntheticEvent) => {
              const { nativeEvent } = syntheticEvent;
              // Ignore standard non-fatal HTTP errors, only trigger full error state on critical failures
              if (nativeEvent.statusCode >= 500) {
                handleError();
              }
            }}
            onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    // paddingTop ensures safe area for android notch
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  webViewContainer: {
    flex: 1,
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});
