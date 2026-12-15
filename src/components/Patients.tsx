import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import Heading from "./Heading";
import Badge from "./Badge";
import Modal from "./Modal";
import { patients as initialPatients, type Patient } from "../data";

type PatientForm = {
  name: string;
  age: string;
  gender: string;
  condition: string;
  status: string;
  last: string;
};

const emptyForm: PatientForm = {
  name: "",
  age: "",
  gender: "Female",
  condition: "",
  status: "Active",
  last: "",
};

const formatDate = (value: string) => {
  const date = new Date(value + "T00:00:00");
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

export default function Patients() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All");
  const [rows, setRows] = useState(initialPatients);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<PatientForm>(emptyForm);
  const [error, setError] = useState("");

  const list = useMemo(
    () =>
      rows.filter(
        (p) =>
          (p.name + p.id + p.condition)
            .toLowerCase()
            .includes(q.toLowerCase()) &&
          (filter === "All" || p.status === filter),
      ),
    [q, filter, rows],
  );

  const close = () => {
    setOpen(false);
    setForm(emptyForm);
    setError("");
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = form.name.trim();
    const condition = form.condition.trim();
    const last = form.last.trim();
    const age = Number(form.age);

    if (!name || !condition || !last || !form.age) {
      setError("Please fill in all fields.");
      return;
    }
    if (!Number.isFinite(age) || age < 0 || age > 120) {
      setError("Please enter a valid age.");
      return;
    }

    const patient: Patient = {
      id: "PT-" + (1000 + rows.length + 1),
      name,
      age,
      gender: form.gender,
      condition,
      last: formatDate(last),
      status: form.status,
      initials: name
        .split(" ")
        .filter(Boolean)
        .map((x) => x[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
    };

    setRows([patient, ...rows]);
    close();
  };

  return (
    <>
      <Heading
        eyebrow="PATIENT DIRECTORY"
        title="Patients"
        desc="Manage patient information and keep records up to date."
        action={
          <button className="btn primary" onClick={() => setOpen(true)}>
            <Plus size={16} /> Add patient
          </button>
        }
      />
      <section className="panel tablepanel">
        <div className="toolbar">
          <div className="searchbox">
            <Search size={16} />
            <input
              placeholder="Search by name, ID or condition..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search patients"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            aria-label="Filter patients"
          >
            <option value="All">All patients</option>
            <option value="Active">Active</option>
            <option value="Follow-up">Follow-up</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
        <div className="overflow">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Patient ID</th>
                <th>Age / Gender</th>
                <th>Condition</th>
                <th>Last visit</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {list.map((p) => (
                <tr key={p.id}>
                  <td>
                    <b className="initial">{p.initials}</b>
                    <strong>{p.name}</strong>
                  </td>
                  <td>{p.id}</td>
                  <td>
                    {p.age} yrs · {p.gender}
                  </td>
                  <td>{p.condition}</td>
                  <td>{p.last}</td>
                  <td>
                    <Badge status={p.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!list.length && <p className="empty">No matching patients found.</p>}
        </div>
        <p className="tablefoot">
          Showing {list.length} of {rows.length} patients
        </p>
      </section>
      <p className="disclaimer">
        Demo environment · All names and records are fictional.
      </p>

      <Modal
        title="Add patient"
        desc="Create a new fictional patient record for this demo."
        open={open}
        onClose={close}
      >
        <form className="form" onSubmit={submit}>
          <div className="form-grid">
            <div className="field full">
              <label htmlFor="patient-name">Full name</label>
              <input
                id="patient-name"
                placeholder="e.g. Alex Morgan"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="patient-age">Age</label>
              <input
                id="patient-age"
                type="number"
                min="0"
                max="120"
                placeholder="Age"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="patient-gender">Gender</label>
              <select
                id="patient-gender"
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="patient-condition">Condition</label>
              <input
                id="patient-condition"
                placeholder="e.g. Hypertension"
                value={form.condition}
                onChange={(e) => setForm({ ...form, condition: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="patient-status">Status</label>
              <select
                id="patient-status"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="Active">Active</option>
                <option value="Follow-up">Follow-up</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
            <div className="field full">
              <label htmlFor="patient-last">Last visit</label>
              <input
                id="patient-last"
                type="date"
                value={form.last}
                onChange={(e) => setForm({ ...form, last: e.target.value })}
              />
            </div>
          </div>
          {error && <p className="form-error">{error}</p>}
          <div className="form-actions">
            <button type="button" className="btn secondary" onClick={close}>
              Cancel
            </button>
            <button type="submit" className="btn primary">
              Add patient
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
