import { Routes, Route } from "react-router-dom";
import Shell from "./components/Shell";
import Dashboard from "./components/Dashboard";
import Patients from "./components/Patients";
import Appointments from "./components/Appointments";
import Records from "./components/Records";
import SettingsPage from "./components/SettingsPage";
import useTheme from "./hooks/useTheme";

export default function App() {
  useTheme();
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/patients" element={<Patients />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/records" element={<Records />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </Shell>
  );
}
