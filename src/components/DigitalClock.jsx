import React, { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";

function DigitalClock({ showSeconds }) {

  const [time, setTime] = useState(new Date());

  useEffect(() => {

    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);

  }, []);

  let hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const period = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;

  if (hours === 0) {
    hours = 12;
  }

  const formattedHours = String(hours).padStart(2, "0");
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  const date = time.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

  return (
    <div className="digital-clock">

      <div className="digital-time">

        {formattedHours}
        <span>:</span>
        {formattedMinutes}

        {showSeconds && (
          <>
            <span>:</span>
            {formattedSeconds}
          </>
        )}

        <small>{period}</small>

      </div>

      <div className="digital-date">

        <CalendarDays size={18} />

        {date}

      </div>

      <div className="timezone-label">
        Local Time • India Standard Time
      </div>

    </div>
  );
}

export default DigitalClock;