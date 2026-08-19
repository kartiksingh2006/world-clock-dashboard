import React, { useEffect, useState } from "react";
import {
  AlarmClock,
  Plus,
  Trash2,
  Bell
} from "lucide-react";

function AlarmPanel() {

  const [alarms, setAlarms] = useState([
    {
      id: 1,
      time: "15:00",
      label: "Study",
      enabled: true
    },
    {
      id: 2,
      time: "18:30",
      label: "Meeting",
      enabled: false
    }
  ]);

  const [alarmTime, setAlarmTime] = useState("");
  const [alarmLabel, setAlarmLabel] = useState("");

  useEffect(() => {

    const timer = setInterval(() => {

      const now = new Date();

      const currentTime =
        String(now.getHours()).padStart(2, "0") +
        ":" +
        String(now.getMinutes()).padStart(2, "0");

      alarms.forEach(alarm => {

        if (
          alarm.enabled &&
          alarm.time === currentTime &&
          now.getSeconds() === 0
        ) {

          alert(`⏰ Alarm: ${alarm.label}`);

        }

      });

    }, 1000);

    return () => clearInterval(timer);

  }, [alarms]);

  const addAlarm = () => {

    if (!alarmTime) {
      alert("Please select an alarm time.");
      return;
    }

    const newAlarm = {
      id: Date.now(),
      time: alarmTime,
      label: alarmLabel || "Alarm",
      enabled: true
    };

    setAlarms([...alarms, newAlarm]);

    setAlarmTime("");
    setAlarmLabel("");
  };

  const toggleAlarm = (id) => {

    setAlarms(
      alarms.map(alarm =>
        alarm.id === id
          ? {
              ...alarm,
              enabled: !alarm.enabled
            }
          : alarm
      )
    );

  };

  const deleteAlarm = (id) => {

    setAlarms(
      alarms.filter(alarm => alarm.id !== id)
    );

  };

  return (
    <section className="panel alarm-panel">

      <div className="panel-header">

        <div className="panel-title">

          <div className="panel-icon">
            <AlarmClock size={21} />
          </div>

          <div>
            <h2>Alarms</h2>
            <p>Manage your reminders</p>
          </div>

        </div>

        <Bell size={20} />

      </div>

      <div className="alarm-form">

        <input
          type="time"
          value={alarmTime}
          onChange={(e) => setAlarmTime(e.target.value)}
        />

        <input
          type="text"
          placeholder="Alarm label"
          value={alarmLabel}
          onChange={(e) => setAlarmLabel(e.target.value)}
        />

        <button
          className="add-alarm-button"
          onClick={addAlarm}
        >
          <Plus size={18} />
          Add Alarm
        </button>

      </div>

      <div className="alarm-list">

        {alarms.length === 0 ? (

          <div className="empty-state">
            <AlarmClock size={35} />
            <p>No alarms created</p>
          </div>

        ) : (

          alarms.map(alarm => (

            <div
              className={
                alarm.enabled
                  ? "alarm-card active"
                  : "alarm-card"
              }
              key={alarm.id}
            >

              <div className="alarm-info">

                <strong>
                  {alarm.time}
                </strong>

                <span>
                  {alarm.label}
                </span>

              </div>

              <div className="alarm-actions">

                <button
                  className={
                    alarm.enabled
                      ? "toggle on"
                      : "toggle"
                  }
                  onClick={() => toggleAlarm(alarm.id)}
                >
                  <span></span>
                </button>

                <button
                  className="delete-button"
                  onClick={() => deleteAlarm(alarm.id)}
                >
                  <Trash2 size={17} />
                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </section>
  );
}

export default AlarmPanel;