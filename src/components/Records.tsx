import { useState } from "react";
import { FileText, Plus, Search } from "lucide-react";
import Heading from "./Heading";
import Modal from "./Modal";

type RecordItem = {
  id: string;
  title: string;
  patient: string;
  department: string;
  date: string;
};

type RecordForm = {
  title: string;
  patient: string;
  department: string;
  date: string;
};

const initialRecords: RecordItem[] = [
  { id: "MR-8031", title: "Consultation summary", patient: "Olivia Rhye", department: "Cardiology", date: "Dec 12, 2026" },
  { id: "MR-8030", title: "Lab results", patient: "Phoenix Baker", department: "Endocrinology", date: "Dec 11, 2026" },
  { id: "MR-8029", title: "Prescription note", patient: "Lana Steiner", department: "Pulmonology", date: "Dec 10, 2026" },
  { id: "MR-8028", title: "Consultation summary", patient: "Demi Wilkinson", department: "Neurology", date: "Dec 08, 2026" },
];

const emptyForm: RecordForm = {
  title: "",
  patient: "",
  department: "",
  date: "",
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

export default function Records() {
  const [rows, setRows] = useState(initialRecords);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<RecordItem | null>(null);
  const [form, setForm] = useState<RecordForm>(emptyForm);
  const [error, setError] = useState("");

  const rec = rows.filter((x) =>
    [x.id, x.title, x.patient, x.department, x.date]
      .join(" ")
      .toLowerCase()
      .includes(q.toLowerCase()),
  );

  const close = () => {
    setOpen(false);
    setForm(emptyForm);
    setError("");
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const title = form.title.trim();
    const patient = form.patient.trim();
    const department = form.department.trim();

    if (!title || !patient || !department || !form.date) {
      setError("Please fill in all fields.");
      return;
    }

    const record: RecordItem = {
      id: "MR-" + (8000 + rows.length + 31),
      title,
      patient,
      department,
      date: formatDate(form.date),
    };

    setRows([record, ...rows]);
    close();
  };

  return (
    <>
      <Heading
        eyebrow="PATIENT DOCUMENTATION"
        title="Medical records"
        desc="Browse fictional clinical documents in this demonstration."
        action={
          <button className="btn primary" onClick={() => setOpen(true)}>
            <Plus size={16} /> Add record
          </button>
        }
      />
      <section className="panel tablepanel">
        <div className="toolbar">
          <div className="searchbox">
            <Search size={16} />
            <input
              placeholder="Search records..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search records"
            />
          </div>
          <span className="muted">{rec.length} records</span>
        </div>
        {rec.map((r) => (
          <button className="record" key={r.id} onClick={() => setSelected(r)} type="button">
            <FileText />
            <span>
              <strong>{r.title}</strong>
              <small>
                {r.patient} · {r.department}
              </small>
            </span>
            <time>{r.date}</time>
          </button>
        ))}
        {!rec.length && <p className="empty">No matching records found.</p>}
      </section>
      <p className="disclaimer">
        Demonstration records only. Never enter real patient information.
      </p>

      <Modal
        title="Add record"
        desc="Create a new fictional medical record for this demo."
        open={open}
        onClose={close}
      >
        <form className="form" onSubmit={submit}>
          <div className="form-grid">
            <div className="field full">
              <label htmlFor="record-title">Record title</label>
              <input
                id="record-title"
                placeholder="e.g. Consultation summary"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="record-patient">Patient name</label>
              <input
                id="record-patient"
                placeholder="e.g. Alex Morgan"
                value={form.patient}
                onChange={(e) => setForm({ ...form, patient: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="record-dept">Department</label>
              <input
                id="record-dept"
                placeholder="e.g. Cardiology"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
              />
            </div>
            <div className="field full">
              <label htmlFor="record-date">Date</label>
              <input
                id="record-date"
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>
          </div>
          {error && <p className="form-error">{error}</p>}
          <div className="form-actions">
            <button type="button" className="btn secondary" onClick={close}>
              Cancel
            </button>
            <button type="submit" className="btn primary">
              Add record
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        title="Record details"
        desc="Fictional record information for demonstration only."
        open={!!selected}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div className="record-details">
            <div className="detail-row">
              <span>Record ID</span>
              <strong>{selected.id}</strong>
            </div>
            <div className="detail-row">
              <span>Title</span>
              <strong>{selected.title}</strong>
            </div>
            <div className="detail-row">
              <span>Patient</span>
              <strong>{selected.patient}</strong>
            </div>
            <div className="detail-row">
              <span>Department</span>
              <strong>{selected.department}</strong>
            </div>
            <div className="detail-row">
              <span>Date</span>
              <strong>{selected.date}</strong>
            </div>
            <div className="form-actions">
              <button type="button" className="btn secondary" onClick={() => setSelected(null)}>
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
