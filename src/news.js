import { useState, useEffect } from "react";

function AttendanceTimer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return; // only start timer if running

    const timer = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    // Cleanup when timer stops or component unmounts
    return () => clearInterval(timer);
  }, [running]);

  return (
    <div>
      <h3>Attendance Time: {seconds} sec</h3>
      <button onClick={() => setRunning(true)}>Join Class</button>
      <button onClick={() => setRunning(false)}>End Class</button>
    </div>
  );
}

export default AttendanceTimer;
