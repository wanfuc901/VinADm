import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import Sidebar from "../components/navigation/Sidebar";
import Topbar from "../components/navigation/Topbar";

export default function AdminLayout() {
  return (
    <div className="container">
      <motion.div className="window blur">
        <Topbar />
        <div style={{ display: "flex", minHeight: "82vh" }}>
          <Sidebar />
          <main style={{ flex: 1, padding: 18 }}>
            <Outlet />
          </main>
        </div>
      </motion.div>
    </div>
  );
}
