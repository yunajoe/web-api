import { useEffect, useRef } from "react";
import "./App.css";

function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleVisibilityChange = () => {
    if (!videoRef.current) return;
    if (document.visibilityState === "hidden") {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
  };

  useEffect(() => {
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <>
      <video
        ref={videoRef}
        style={{ width: "500px", height: "500px" }}
        controls
      >
        <source src="src/assets/guitar.mp4" type="video/mp4" />
      </video>
      <div className="container">
        - 사용자가 탭을 다른 곳으로 전환하면 비디오가 자동으로 일시정지되고,
        다시 돌아오면 이어서 재생됨.
      </div>
    </>
  );
}

export default App;
