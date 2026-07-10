interface UseViewerRequestListParams {
  linkId?: string;
  dataroomId?: string;
  viewerId?: string | null;
  [key: string]: unknown;
}

export function useViewerRequestList(_params?: UseViewerRequestListParams) {
  return {
    enabled: false,
    requestList: null,
    isLoading: false,
    error: null,
  };
}
