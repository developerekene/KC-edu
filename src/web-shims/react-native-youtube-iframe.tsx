import React from "react";

type YoutubeIframeProps = {
  height?: number;
  width?: number | string;
  videoId: string;
  play?: boolean;
};

const YoutubeIframe: React.FC<YoutubeIframeProps> = ({
  height = 220,
  width = "100%",
  videoId,
  play = false,
}) => {
  const autoplay = play ? 1 : 0;
  const src = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=${autoplay}&rel=0&modestbranding=1&playsinline=1`;

  return (
    <div style={{ width: "100%", maxWidth: width, height, backgroundColor: "#000000" }}>
      <iframe
        title={`YouTube lesson ${videoId}`}
        src={src}
        style={{
          width: "100%",
          height: "100%",
          border: "none",
          display: "block",
        }}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
      />
    </div>
  );
};

export default YoutubeIframe;
