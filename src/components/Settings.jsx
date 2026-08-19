import React from "react";
import {
  Settings as SettingsIcon,
  Moon,
  Clock3,
  Sun
} from "lucide-react";

function Settings({
  darkMode,
  setDarkMode,
  showSeconds,
  setShowSecondss
}) {

  return (
    <section className="panel settings-panel">

      <div className="panel-header">

        <div className="panel-title">

          <div className="panel-icon">
            <SettingsIcon size={21} />
          </div>

          <div>
            <h2>Settings</h2>
            <p>Customize your dashboard</p>
          </div>

        </div>

      </div>

      <div className="settings-list">

        {/* Theme */}
        <div className="setting-item">

          <div className="setting-info">

            <div className="setting-symbol">

              {darkMode
                ? <Moon size={19} />
                : <Sun size={19} />
              }

            </div>

            <div>
              <strong>Dark Mode</strong>
              <span>
                Change dashboard appearance
              </span>
            </div>

          </div>

          <button
            className={
              darkMode
                ? "toggle on"
                : "toggle"
            }
            onClick={() => setDarkMode(!darkMode)}
          >
            <span></span>
          </button>

        </div>

        {/* Seconds */}
        <div className="setting-item">

          <div className="setting-info">

            <div className="setting-symbol">
              <Clock3 size={19} />
            </div>

            <div>
              <strong>Show Seconds</strong>
              <span>
                Display seconds on digital clock
              </span>
            </div>

          </div>

          <button
            className={
              showSeconds
                ? "toggle on"
                : "toggle"
            }
            onClick={() =>
              setShowSeconds(!showSeconds)
            }
          >
            <span></span>
          </button>

        </div>

      </div>

      <div className="settings-note">
        ⚡ Settings update the dashboard instantly.
      </div>

    </section>
  );
}

export default Settings;