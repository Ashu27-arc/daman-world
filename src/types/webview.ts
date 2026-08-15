export interface WebViewNavigationState {
  canGoBack: boolean;
  canGoForward: boolean;
  loading: boolean;
  title: string;
  url: string;
}

export interface WebViewState {
  hasError: boolean;
  isLoading: boolean;
  key: number;
}
