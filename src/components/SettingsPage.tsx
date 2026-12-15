import { useState } from "react";
import { Activity, Bell, UserRound } from "lucide-react";
import Heading from "./Heading";
import Modal from "./Modal";

type Profile = {
  name: string;
  role: string;
  email: string;
};

type Notifications = {
  reminders: boolean;
  email: boolean;
  newPatients: boolean;
};

const emptyProfile: Profile = {
  name: "Jordan Davis",
  role: "Administrator",
  email: "jordan.davis@example.com",
};

export default function SettingsPage() {
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [draft, setDraft] = useState<Profile>(emptyProfile);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [notifications, setNotifications] = useState<Notifications>({
    reminders: true,
    email: false,
    newPatients: true,
  });

  const openEdit = () => {
    setDraft(profile);
    setError("");
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    setError("");
  };

  const saveProfile = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = draft.name.trim();
    const role = draft.role.trim();
    const email = draft.email.trim();
    if (!name || !role || !email) {
      setError("Please fill in all fields.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setProfile({ name, role, email });
    close();
  };

  const toggle = (key: keyof Notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      <Heading
        eyebrow="PREFERENCES"
        title="Settings"
        desc="Manage your workspace preferences."
      />
      <div className="settings">
        <section className="panel">
          <UserRound />
          <h3>Profile information</h3>
          <p>{profile.name} · {profile.role}</p>
          <small>{profile.email}</small>
          <div className="setting-action">
            <button className="btn secondary" type="button" onClick={openEdit}>
              Edit profile
            </button>
          </div>
        </section>

        <section className="panel">
          <Bell />
          <h3>Notifications</h3>
          <p>Choose which demo notifications are enabled.</p>
          <div className="toggle-list">
            <div className="toggle-row">
              <span>
                <strong>Appointment reminders</strong>
                <small>Get reminders for upcoming appointments.</small>
              </span>
              <button
                type="button"
                className={notifications.reminders ? "toggle on" : "toggle"}
                aria-pressed={notifications.reminders}
                aria-label="Appointment reminders"
                onClick={() => toggle("reminders")}
              >
                <span className="toggle-knob" />
              </button>
            </div>
            <div className="toggle-row">
              <span>
                <strong>Email summaries</strong>
                <small>Receive a daily clinic activity summary.</small>
              </span>
              <button
                type="button"
                className={notifications.email ? "toggle on" : "toggle"}
                aria-pressed={notifications.email}
                aria-label="Email summaries"
                onClick={() => toggle("email")}
              >
                <span className="toggle-knob" />
              </button>
            </div>
            <div className="toggle-row">
              <span>
                <strong>New patient alerts</strong>
                <small>Be notified when a new patient is added.</small>
              </span>
              <button
                type="button"
                className={notifications.newPatients ? "toggle on" : "toggle"}
                aria-pressed={notifications.newPatients}
                aria-label="New patient alerts"
                onClick={() => toggle("newPatients")}
              >
                <span className="toggle-knob" />
              </button>
            </div>
          </div>
        </section>

        <section className="panel">
          <Activity />
          <h3>Privacy & security</h3>
          <p>This demo uses fictional data and has no patient database.</p>
          <small>Changes in this workspace are local to your session.</small>
        </section>
      </div>

      <Modal
        title="Edit profile"
        desc="Update your demo workspace profile details."
        open={open}
        onClose={close}
      >
        <form className="form" onSubmit={saveProfile}>
          <div className="form-grid">
            <div className="field full">
              <label htmlFor="profile-name">Full name</label>
              <input
                id="profile-name"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="Your name"
              />
            </div>
            <div className="field">
              <label htmlFor="profile-role">Role</label>
              <input
                id="profile-role"
                value={draft.role}
                onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                placeholder="Role"
              />
            </div>
            <div className="field">
              <label htmlFor="profile-email">Email</label>
              <input
                id="profile-email"
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                placeholder="name@example.com"
              />
            </div>
          </div>
          {error && <p className="form-error">{error}</p>}
          <div className="form-actions">
            <button type="button" className="btn secondary" onClick={close}>
              Cancel
            </button>
            <button type="submit" className="btn primary">
              Save changes
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
