import React, { useState } from "react";
import Header from "./components/Header";
import AnalogClock from "./components/AnalogClock";
import DigitalClock from "./components/DigitalClock";
import TimeZoneManager from "./components/TimeZoneManager";
import AlarmPanel from "./components/AlarmPanel";
import Settings from "./components/Settings";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  const [showSeconds, setShowSeconds] = useState(true);

  return (
    <div className={darkMode ? "app dark" : "app light"}>

      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main className="dashboard">

        {/* TOP CLOCK SECTION */}
        <section className="hero-section">

          <div className="clock-card">

            <div className="clock-title">
              <span className="live-dot"></span>
              LIVE LOCAL TIME
            </div>

            <AnalogClock />

            <DigitalClock
              showSeconds={showSeconds}
            />

          </div>

        </section>

        {/* DASHBOARD CONTENT */}
        <section className="dashboard-grid">

          <TimeZoneManager />

          <AlarmPanel />

          <Settings
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            showSeconds={showSeconds}
            setShowSeconds={setShowSeconds}
          />

        </section>

      </main>

      <footer>
        <p>World Clock Dashboard • React Application</p>
      </footer>

    </div>
  );
}

export default App;