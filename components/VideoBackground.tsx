const VideoBackground = () => {
  return (
    <>
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "black",
          zIndex: -2,
        }}
      />
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: -1,
          opacity: 1,
        }}
      >
        <source src="/stormdragon.mp4" type="video/mp4" />
      </video>
    </>
  );
};

export default VideoBackground;
