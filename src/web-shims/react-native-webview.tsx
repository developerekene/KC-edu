import React from "react";

type WebViewProps = {
  source?: { html?: string; uri?: string };
  style?: any;
  [key: string]: any;
};

export const WebView: React.FC<WebViewProps> = ({ source, style }) => {
  return (
    <iframe
      title="webview"
      src={source?.uri}
      srcDoc={source?.html}
      style={{
        width: "100%",
        height: "100%",
        border: "none",
        ...style,
      }}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
      allowFullScreen
    />
  );
};

export default WebView;
