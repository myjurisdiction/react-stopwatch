import { useEffect, useRef, useState } from "react";

type Mode = "start" | "stop" | "reset" | "none";

const MS_IN_SECONDS = 1000;
const SECONDS_IN_MINS = 60;
const MINUTES_IN_HOUR = 60;

const MS_IN_HOUR = MINUTES_IN_HOUR * SECONDS_IN_MINS * MS_IN_SECONDS;
const MS_IN_MINUTES = SECONDS_IN_MINS * MS_IN_SECONDS;

function formatTime(time: number) {
  const parts = {
    hours: 0,
    minutes: 0,
    seconds: 0,
    ms: 0,
  };

  if (time >= MS_IN_HOUR) {
    parts.hours = Math.floor(time / MS_IN_HOUR);
    time = time % MS_IN_HOUR;
  }

  if (time >= MS_IN_MINUTES) {
    parts.minutes = Math.floor(time / MS_IN_MINUTES);
    time %= MS_IN_MINUTES;
  }

  if (time >= MS_IN_SECONDS) {
    parts.seconds = Math.floor(time / MS_IN_SECONDS);
    time %= MS_IN_SECONDS;
  }

  parts.ms = time;

  return parts;
}

function formatParts(value: number) {
  return value >= 10 ? String(value) : `0${value}`;
}

export const StopWatch: React.FC = () => {
  const lastTickTiming = useRef<number | null>(null);
  const [totalDuration, setTotalDuration] = useState(0);
  const [timerId, setTimerId] = useState<number | null>(null);

  const isRunning = timerId !== null;

  useEffect(() => {
    return () => {
      if (timerId) clearInterval(timerId);
    };
  }, [timerId]);

  function startTimer() {
    lastTickTiming.current = Date.now();

    const id = setInterval(() => {
      const now = Date.now();
      const timeLapsed = now - lastTickTiming.current!;
      setTotalDuration((prevDuration) => prevDuration + timeLapsed);
      lastTickTiming.current = now;
    }, 1);

    setTimerId(id);
  }

  function stopTimer() {
    if (timerId === null) return;
    clearInterval(timerId);
    const now = Date.now();
    setTotalDuration(
      (prevDuration) => prevDuration + (now - lastTickTiming.current!),
    );
    lastTickTiming.current = now;
    setTimerId(null);
  }

  function resetTimer() {
    stopTimer();
    setTotalDuration(0);
  }

  const handleClick = (type: "start" | "stop" | "reset" | "none") => {
    switch (type) {
      case "start":
        startTimer();
        break;

      case "stop":
        stopTimer();
        break;

      case "reset":
        resetTimer();
        break;

      default:
        break;
    }
  };

  const { hours, minutes, seconds, ms } = formatTime(totalDuration);

  return (
    <>
      <div style={{ display: "flex", gap: 6, fontSize: "200px" }}>
        {hours && <div>{formatParts(hours)} h : </div>}
        {minutes && <div>{formatParts(minutes)} m : </div>}
        <div>{formatParts(seconds)} s : </div>
        <div>{formatParts(ms)} ms</div>
      </div>
      <div style={{ display: "flex", gap: 2 }}>
        <button onClick={() => handleClick(isRunning ? "stop" : "start")}>
          {isRunning ? "Stop" : "Start"}
        </button>
        <button onClick={() => handleClick("reset")}>Reset</button>
      </div>
    </>
  );
};
