import React, { useEffect, useState } from "react";
import {
  Globe2,
  Plus,
  Trash2
} from "lucide-react";

const availableZones = [
  {
    city: "Pune",
    country: "India",
    flag: "🇮🇳",
    zone: "Asia/Kolkata"
  },
  {
    city: "New York",
    country: "USA",
    flag: "🇺🇸",
    zone: "America/New_York"
  },
  {
    city: "London",
    country: "United Kingdom",
    flag: "🇬🇧",
    zone: "Europe/London"
  },
  {
    city: "Tokyo",
    country: "Japan",
    flag: "🇯🇵",
    zone: "Asia/Tokyo"
  },
  {
    city: "Dubai",
    country: "UAE",
    flag: "🇦🇪",
    zone: "Asia/Dubai"
  },
  {
    city: "Sydney",
    country: "Australia",
    flag: "🇦🇺",
    zone: "Australia/Sydney"
  },
  {
    city: "Singapore",
    country: "Singapore",
    flag: "🇸🇬",
    zone: "Asia/Singapore"
  },
  {
    city: "Paris",
    country: "France",
    flag: "🇫🇷",
    zone: "Europe/Paris"
  }
];

function TimeZoneManager() {

  const [time, setTime] = useState(new Date());

  const [zones, setZones] = useState([
    availableZones[0],
    availableZones[1],
    availableZones[2],
    availableZones[3]
  ]);

  const [selectedZone, setSelectedZone] = useState("");

  useEffect(() => {

    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);

  }, []);

  const addZone = () => {

    if (!selectedZone) {
      return;
    }

    const zone = availableZones.find(
      item => item.zone === selectedZone
    );

    if (!zone) {
      return;
    }

    const alreadyExists = zones.some(
      item => item.zone === selectedZone
    );

    if (!alreadyExists) {
      setZones([...zones, zone]);
    }

    setSelectedZone("");
  };

  const removeZone = (zone) => {

    setZones(
      zones.filter(item => item.zone !== zone)
    );

  };

  const getTime = (zone) => {

    return new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    }).format(time);

  };

  const getDate = (zone) => {

    return new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      weekday: "short",
      month: "short",
      day: "numeric"
    }).format(time);

  };

  return (
    <section className="panel timezone-panel">

      <div className="panel-header">

        <div className="panel-title">

          <div className="panel-icon">
            <Globe2 size={21} />
          </div>

          <div>
            <h2>World Time Zones</h2>
            <p>Live time across the world</p>
          </div>

        </div>

        <span className="count-badge">
          {zones.length}
        </span>

      </div>

      <div className="add-zone">

        <select
          value={selectedZone}
          onChange={(e) => setSelectedZone(e.target.value)}
        >

          <option value="">
            Select timezone
          </option>

          {availableZones.map(zone => (
            <option
              key={zone.zone}
              value={zone.zone}
            >
              {zone.city} - {zone.country}
            </option>
          ))}

        </select>

        <button
          className="add-button"
          onClick={addZone}
        >
          <Plus size={18} />
          Add
        </button>

      </div>

      <div className="timezone-list">

        {zones.map(zone => (

          <div
            className="timezone-card"
            key={zone.zone}
          >

            <div className="timezone-left">

              <div className="flag">
                {zone.flag}
              </div>

              <div>
                <h3>{zone.city}</h3>

                <p>
                  {zone.country}
                </p>

                <span>
                  {getDate(zone.zone)}
                </span>
              </div>

            </div>

            <div className="timezone-right">

              <strong>
                {getTime(zone.zone)}
              </strong>

              <button
                className="delete-button"
                onClick={() => removeZone(zone.zone)}
                title="Remove timezone"
              >
                <Trash2 size={16} />
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default TimeZoneManager;