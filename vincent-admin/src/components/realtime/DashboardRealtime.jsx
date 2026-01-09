import { useEffect, useState } from "react";
import { socket } from "../../lib/socket";

export default function DashboardRealtime() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    socket.on("realtime_event", (payload) => {
      setEvents((prev) => [payload, ...prev].slice(0, 5));
    });

    return () => {
      socket.off("realtime_event");
    };
  }, []);

  return (
    <div className="card dashboard-flash">
      <div style={{ fontWeight: 700, marginBottom: 8 }}>
        Realtime Activity
      </div>

      <div style={{ display: "grid", gap: 8 }}>
        {events.map((e, i) => (
          <div key={i} className="realtime-row">
            <span>{e.message}</span>
            <span className={`badge ${e.status}`}>
              {e.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
