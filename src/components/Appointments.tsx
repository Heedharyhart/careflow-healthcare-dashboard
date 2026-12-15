import { useState } from "react";
import { Plus, Search } from "lucide-react";
import Heading from "./Heading";
import Badge from "./Badge";
import Modal from "./Modal";
import { appointments as initialAppointments, type Appointment } from "../data";

const STATUS_OPTIONS = ["Confirmed", "Pending", "Completed", "Cancelled"] as const;

type AppointmentForm = {
  patient: string;
  doctor: string;
  dept: string;
  time: string;
  status: string;
};

const emptyForm: AppointmentForm = {
  patient: "",
  doctor: "",
  dept: "",
  time: "",
  status: "Pending",
};

const formatTime = (value: string) => {
  const [hourValue, minute] = value.split(":");
  const hour = Number(hourValue);
  if (!Number.isFinite(hour) || minute === undefined) return value;
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${String(hour12).padStart(2, "0")}:${minute} ${period}`;
};

export default function Appointments() {
  const [rows, setRows] = useState(initialAppointments);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<AppointmentForm>(emptyForm);
  const [error, setError] = useState("");

  const close = () => {
    setOpen(false);
    setForm(emptyForm);
    setError("");
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const patient = form.patient.trim();
    const doctor = form.doctor.trim();
    const dept = form.dept.trim();
    const time = form.time;

    if (!patient || !doctor || !dept || !time) {
      setError("Please fill in all fields.");
      return;
    }

    const appointment: Appointment = {
      id: "AP-" + (2100 + rows.length + 1),
      patient,
      doctor,
      dept,
      time: formatTime(time),
      status: form.status,
      initials: patient
        .split(" ")
        .filter(Boolean)
        .map((x) => x[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
    };

    setRows([appointment, ...rows]);
    close();
  };

  const list = rows.filter(
    (a) =>
      (a.patient + a.id + a.doctor).toLowerCase().includes(q.toLowerCase()) &&
      (filter === "All" || a.status === filter),
  );

  return (
    <>
      <Heading
        eyebrow="CLINIC SCHEDULE"
        title="Appointments"
        desc="Schedule and manage patient visits."
        action={
          <button className="btn primary" onClick={() => setOpen(true)}>
            <Plus size={16} /> New appointment
          </button>
        }
      />
      <section className="panel tablepanel">
        <div className="toolbar">
          <div className="searchbox">
            <Search size={16} />
            <input
              placeholder="Search appointments..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search appointments"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            aria-label="Filter appointments"
          >
            <option value="All">All statuses</option>
            {STATUS_OPTIONS.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </div>
        <div className="overflow">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Appointment ID</th>
                <th>Doctor / department</th>
                <th>Time</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {list.map((a) => (
                <tr key={a.id}>
                  <td>
                    <b className="initial">{a.initials}</b>
                    <strong>{a.patient}</strong>
                  </td>
                  <td>{a.id}</td>
                  <td>
                    {a.doctor}
                    <small className="muted">{a.dept}</small>
                  </td>
                  <td>{a.time}</td>
                  <td>
                    <Badge status={a.status} />
                  </td>
                  <td>
                    <select
                      className="statusselect"
                      value={a.status}
                      aria-label={`Update status for ${a.patient}`}
                      onChange={(e) =>
                        setRows(
                          rows.map((x) =>
                            x.id === a.id ? { ...x, status: e.target.value } : x,
                          ),
                        )
                      }
                    >
                      {STATUS_OPTIONS.map((x) => (
                        <option key={x} value={x}>
                          {x}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="tablefoot">
          Showing {list.length} appointments · Changes are temporary in this demo.
        </p>
      </section>
      <p className="disclaimer">
        Demo environment · All names and records are fictional.
      </p>

      <Modal
        title="New appointment"
        desc="Schedule a new fictional appointment for this demo."
        open={open}
        onClose={close}
      >
        <form className="form" onSubmit={submit}>
          <div className="form-grid">
            <div className="field full">
              <label htmlFor="appt-patient">Patient name</label>
              <input
                id="appt-patient"
                placeholder="e.g. Alex Morgan"
                value={form.patient}
                onChange={(e) => setForm({ ...form, patient: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="appt-doctor">Doctor</label>
              <input
                id="appt-doctor"
                placeholder="e.g. Dr. Emily Carter"
                value={form.doctor}
                onChange={(e) => setForm({ ...form, doctor: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="appt-dept">Department</label>
              <input
                id="appt-dept"
                placeholder="e.g. Cardiology"
                value={form.dept}
                onChange={(e) => setForm({ ...form, dept: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="appt-time">Time</label>
              <input
                id="appt-time"
                type="time"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="appt-status">Status</label>
              <select
                id="appt-status"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                {STATUS_OPTIONS.map((x) => (
                  <option key={x} value={x}>
                    {x}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {error && <p className="form-error">{error}</p>}
          <div className="form-actions">
            <button type="button" className="btn secondary" onClick={close}>
              Cancel
            </button>
            <button type="submit" className="btn primary">
              Create appointment
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
