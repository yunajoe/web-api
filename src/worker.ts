let MSecond = 0;
let intervalId = 0;
let sum = 0;
onmessage = function (e) {
  // e.data 는 변경하지 못한다. 왜냐하면은 read-only data이기 떄문이다
  const result = e.data;
  console.log("result", result);

  const { workerTimerSecond, workerTimerMSecond } = result;
  if (
    typeof workerTimerSecond === "number" &&
    typeof workerTimerSecond === "number"
  ) {
    sum = workerTimerSecond + workerTimerMSecond;
  }

  intervalId = setInterval(() => {
    MSecond += 1;
    postMessage({
      mSecond: sum > 0 ? sum : MSecond,
      intervalId: intervalId,
      workerTimerMSecond,
      workerTimerSecond,
    });
  }, 100);
};
