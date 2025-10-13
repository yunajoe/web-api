import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  // web-worker timer
  const [workerTimerSecond, setWorkerTimerSecond] = useState(0);
  const [workerTimerMSecond, setWorkerTimerMSecond] = useState(0);

  // normal timer
  const [normalTimerSecond, setNormalTimerSecond] = useState(0);
  const [normalTimerMSecond, setNormalTimerMSecond] = useState(0);

  const workerRef = useRef<Worker | null>(null);
  const timerRef = useRef<number | null>(null);
  // const workerTimerRef = useRef<number | null>(null);

  // 여기에서 postMessge 메서드를 사용안하면은 데이터가 worker.ts파일이 불러오지를 않는다. 왜쥬?
  // worker timer
  const handleStartWorkerTime = () => {
    if (workerTimerMSecond && workerTimerMSecond) {
      console.log("N번쨰 스타뚜!");

      workerRef.current = new Worker(new URL("./worker.ts", import.meta.url)); // 다시 연결

      // 현재 second를 보여주는것...
      workerRef.current?.postMessage({
        workerTimerSecond,
        workerTimerMSecond,
      });
      const worker = workerRef.current;

      //
      worker.onmessage = function (e) {
        const { mSecond, workerTimerMSecond, workerTimerSecond } = e.data;
        console.log("msSecond22222", mSecond);

        setWorkerTimerMSecond(workerTimerMSecond);
        setWorkerTimerSecond(workerTimerSecond);
      };
    } else {
      workerRef.current?.postMessage({});
    }
  };

  // normal timer
  const handleStartNormalTime = () => {
    // 탭전환을 하면은 timer가 멈춘다.
    timerRef.current = setInterval(() => {
      setNormalTimerMSecond((prevMS) => {
        if (prevMS >= 9) {
          setNormalTimerSecond((prevSec) => prevSec + 1);
          return 0;
        }
        return prevMS + 1;
      });
    }, 100);
  };

  // timer 시작하기
  const handleStartTimer = () => {
    handleStartWorkerTime();
    handleStartNormalTime();
  };
  // timer pause하기
  const handlePauseTimer = () => {
    if (typeof timerRef.current === "number") {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (workerRef.current) {
      workerRef.current.terminate();
    }
  };

  // mseCond가 증가되기.
  useEffect(() => {
    console.log("워커 파일을 불러옵니다.");
    workerRef.current = new Worker(new URL("./worker.ts", import.meta.url));
    const worker = workerRef.current;

    worker.onmessage = function (e) {
      const { mSecond } = e.data;
      console.log("mSecond ===>>", mSecond);

      setWorkerTimerMSecond(mSecond % 10);
      setWorkerTimerSecond(Math.floor(mSecond / 10));
    };
    return () => {
      console.log("worker가 끊깁니당~");
      worker.terminate();
    };
  }, []);

  return (
    <div className="container">
      <div className="button-container">
        <button onClick={handleStartTimer}>Start Timer</button>
        <button onClick={handlePauseTimer}>Pause Timer</button>
      </div>

      <div className="worker">
        <p className="time">
          {workerTimerSecond}.{workerTimerMSecond}s
        </p>
        <p>Worker Timer</p>
      </div>
      <div className="interval">
        <p className="time">
          {normalTimerSecond}.{normalTimerMSecond}s
        </p>
        <p>Normal Timer</p>
      </div>
    </div>
  );
}

export default App;
