import { useEffect, useState } from "react";

export default function Timer({ time, onEnd }) {
  const [seconds, setSeconds] = useState(time);

  useEffect(() => {
    if (seconds <= 0) {
      onEnd();
      return;
    }

    const interval = setInterval(() => {
      setSeconds((s) => s - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [seconds]);

  return <div>⏳ {seconds}s</div>;
}