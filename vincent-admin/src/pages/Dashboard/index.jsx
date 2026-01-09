import { useEffect, useRef, useState } from "react";
import { Film, CalendarDays, Ticket, Users, Coins } from "lucide-react";
import { motion } from "framer-motion";
import DataTable from "../../components/data/DataTable";
import Card from "../../components/ui/Card";
import DashboardStats from "./DashboardStats";
import DashboardChart from "./DashboardChart";
import DashboardRealtime from "./DashboardRealtime";
import "../../styles/dashboard.css";
import { dashboardService } from "../../services/dashboard.service";
import { socket } from "../../lib/socket";

const PAGE_SIZE = 3;

const motionFadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, ease: "easeOut" },
};


export default function Dashboard() {
  const columns = [
    { key: "id", label: "Ticket ID" },
    { key: "movie", label: "Movie" },
    { key: "seats", label: "Seats" },
    { key: "status", label: "Status", type: "badge" },
    { key: "time", label: "Time" },
  ];

  const [stats, setStats] = useState([]);
  const [allRows, setAllRows] = useState([]);
  const [page, setPage] = useState(1);
  const loaded = useRef(false);

  /* ===== LOAD DATA ===== */
  const loadDashboard = async () => {
    const [statsRes, ticketsRes] = await Promise.allSettled([
      dashboardService.getStats(),
      dashboardService.getRecentTickets(),
    ]);

    if (statsRes.status === "fulfilled") {
      const s = statsRes.value?.data?.data ?? statsRes.value?.data;
      if (s) {
        setStats([
          { title: "Movies", value: s.movies, hint: "Catalog", icon: Film },
          { title: "Showtimes", value: s.showtimes, hint: "Scheduled", icon: CalendarDays },
          { title: "Tickets", value: s.tickets, hint: "Total", icon: Ticket },
          { title: "Users", value: s.users, hint: "Registered", icon: Users },
          { title: "Revenue", value: s.revenue + "₫", hint: "This month", icon: Coins },
        ]);
      }
    }

    if (ticketsRes.status === "fulfilled") {
      const list = Array.isArray(ticketsRes.value?.data)
        ? ticketsRes.value.data
        : ticketsRes.value?.data?.data ?? [];

      setAllRows(
        list.map(r => ({
          id: r.ticket_id ?? r.id,
          movie: r.title ?? "—",
          seats: r.seats ?? "—",
          status: r.status,
          time: r.show_time ?? r.created_at ?? "—",
        }))
      );

      setPage(1);
    }
  };

  /* ===== SOCKET ===== */
  useEffect(() => {
    const onUpdate = () => loadDashboard();

    socket.on("dashboard_update", onUpdate);

    if (!loaded.current) {
      loaded.current = true;
      loadDashboard();
    }

    return () => socket.off("dashboard_update", onUpdate);
  }, []);

  /* ===== PAGINATION ===== */
  const start = (page - 1) * PAGE_SIZE;
  const rows = allRows.slice(start, start + PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(allRows.length / PAGE_SIZE));

    return (
    <div className="dashboard-root">
      <DashboardStats items={stats} />

      <div className="dashboard-grid">
        {/* LEFT */}
        <motion.div {...motionFadeUp} className="dashboard-left">
          <Card title="Recent Tickets" className="dashboard-card-fill">
            <DataTable columns={columns} rows={rows} />

            {allRows.length > PAGE_SIZE && (
              <div className="dashboard-pagination">
                <button
                  className="dashboard-page-btn"
                  disabled={page === 1}
                  onClick={() => setPage(p => p - 1)}
                >
                  ◀
                </button>

                <span className="dashboard-page-text">
                  {page} / {totalPages}
                </span>

                <button
                  className="dashboard-page-btn"
                  disabled={page === totalPages}
                  onClick={() => setPage(p => p + 1)}
                >
                  ▶
                </button>
              </div>
            )}
          </Card>
        </motion.div>

        {/* RIGHT */}
        <div className="dashboard-right">
          <DashboardRealtime />
          <Card title="Tips" subtitle="Keyboard & workflow">
            <div className="dashboard-tip-text">
              Search nhanh ở topbar, sau đó vào Movies/Tickets để thao tác.
              Khi backend emit event, dashboard sẽ tự reload realtime.
            </div>
          </Card>
        </div>
      </div>

      <DashboardChart />
    </div>
  );

}
