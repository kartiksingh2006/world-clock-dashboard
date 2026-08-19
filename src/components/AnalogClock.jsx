import React, { useEffect, useState } from "react";

function AnalogClock() {

  const [time, setTime] = useState(new Date());

  useEffect(() => {

    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);

  }, []);

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  const secondAngle = seconds * 6;
  const minuteAngle = minutes * 6 + seconds * 0.1;
  const hourAngle = (hours % 12) * 30 + minutes * 0.5;

  const numbers = [];

  for (let i = 1; i <= 12; i++) {
    const angle = i * 30;

    numbers.push(
      <span
        key={i}
        className="clock-number"
        style={{
          transform: `rotate(${angle}deg) translateY(-105px) rotate(-${angle}deg)`
        }}
      >
        {i}
      </span>
    );
  }

  return (
    <div className="analog-clock">

      <div className="clock-face">

        {/* Clock Numbers */}
        {numbers}

        {/* Hour Hand */}
        <div
          className="clock-hand hour-hand"
          style={{
            transform: `rotate(${hourAngle}deg)`
          }}
        ></div>

        {/* Minute Hand */}
        <div
          className="clock-hand minute-hand"
          style={{
            transform: `rotate(${minuteAngle}deg)`
          }}
        ></div>

        {/* Second Hand */}
        <div
          className="clock-hand second-hand"
          style={{
            transform: `rotate(${secondAngle}deg)`
          }}
        ></div>

        {/* Center */}
        <div className="clock-center"></div>

      </div>

    </div>
  );
}

export default AnalogClock;