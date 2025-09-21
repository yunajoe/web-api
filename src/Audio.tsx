import { useEffect, useRef } from "react";
import "./App.css";

// TODO: 의도적으로 tab하여 정지 시키면은  => handlevisibiltihX
// 그 외에는 다 handlevisibilith가 실행되게 한다.
function Audio() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isClickRef = useRef(false);
  const isPlaying = useRef(false);

  const handleVisibilityChange = () => {
    if (!videoRef.current) return;

    //  클릭 && 정지
    if (isClickRef.current && !isPlaying.current) return;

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
        onClick={() => {
          if (isPlaying.current) {
            isPlaying.current = false;
          } else {
            isPlaying.current = true;
          }
          isClickRef.current = true;
        }}
      >
        <source src="src/assets/guitar.mp4" type="video/mp4" />
      </video>
      <div className="container">
        <p>
          - 사용자가 탭을 다른 곳으로 전환하면 비디오가 자동으로 일시정지되고,
          다시 돌아오면 이어서 재생됨.
        </p>
        <p> - 사용자가 직접 일시정지를 한 경우에는 일시정지가 유지된다.</p>
      </div>
    </>
  );
}

export default Audio;
