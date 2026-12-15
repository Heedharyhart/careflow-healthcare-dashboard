import { Link } from "react-router-dom";
import { Activity, CalendarDays, Clock3, Users } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Heading from "./Heading";
import Stat from "./Stat";
import Badge from "./Badge";
import AppointmentTable from "./AppointmentTable";
import { appointments, chart } from "../data";
import useTheme from "../hooks/useTheme";

export default function Dashboard() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <>
      <Heading
        eyebrow="TUESDAY, DECEMBER 15, 2026"
        title="Good morning, Jordan ✦"
        desc="Here's what's happening at your clinic today."
      />
      <div className="stats">
        <Stat
          label="Total patients"
          value="2,420"
          delta="+12.8%"
          icon={<Users />}
          kind="purple"
        />
        <Stat
          label="Appointments today"
          value="48"
          delta="+8.2%"
          icon={<CalendarDays />}
          kind="blue"
        />
        <Stat
          label="Pending appointments"
          value="12"
          delta="3 urgent"
          icon={<Clock3 />}
          kind="orange"
        />
        <Stat
          label="Patient satisfaction"
          value="96.8%"
          delta="+2.4%"
          icon={<Activity />}
          kind="green"
        />
      </div>
      <div className="twocol">
        <section className="panel">
          <div className="panelhead">
            <div>
              <h2>Patient visits</h2>
              <p>Patient activity across the week</p>
            </div>
            <select aria-label="Time range">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="legend">
            <span>● Patients</span>
            <span>● Appointments</span>
          </div>
          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chart}>
                <defs>
                  <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7969e8" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#7969e8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={isDark ? "#2a3648" : "#edf0f5"} vertical={false} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} stroke={isDark ? "#8d9aaf" : "#98a2b3"} />
                <Tooltip
                  contentStyle={{
                    background: isDark ? "#172233" : "#ffffff",
                    border: `1px solid ${isDark ? "#344357" : "#edf0f5"}`,
                    borderRadius: "8px",
                    color: isDark ? "#e8edf5" : "#202939",
                  }}
                />
                <Area
                  dataKey="patients"
                  stroke="#8b82e8"
                  fill="url(#fill)"
                  strokeWidth={2.5}
                />
                <Area
                  dataKey="visits"
                  stroke="#6fb2e8"
                  fill="none"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="chartfoot">
            <b>338</b> total patient visits <em>↗ 14.5% from last week</em>
          </div>
        </section>
        <section className="panel">
          <div className="panelhead">
            <div>
              <h2>Today's schedule</h2>
              <p>Tuesday, December 15</p>
            </div>
            <Link to="/appointments">View calendar →</Link>
          </div>
          {appointments.map((a) => (
            <div className="schedule" key={a.id}>
              <time>{a.time}</time>
              <b>{a.initials}</b>
              <span>
                <strong>{a.patient}</strong>
                <small>
                  {a.dept} · {a.doctor}
                </small>
                <Badge status={a.status} />
              </span>
            </div>
          ))}
        </section>
      </div>
      <section className="panel tablepanel">
        <div className="panelhead">
          <div>
            <h2>Recent appointments</h2>
            <p>Keep track of your latest patient appointments.</p>
          </div>
          <Link to="/appointments">View all →</Link>
        </div>
        <AppointmentTable rows={appointments} />
      </section>
      <p className="disclaimer">
        Demo environment · All names and records are fictional.
      </p>
    </>
  );
}
