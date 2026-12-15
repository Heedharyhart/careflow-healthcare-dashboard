import Badge from "./Badge";
import type { Appointment } from "../data";

type AppointmentTableProps = {
  rows: Appointment[];
};

export default function AppointmentTable({ rows }: AppointmentTableProps) {
  return (
    <div className="overflow">
      <table>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Appointment ID</th>
            <th>Department</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((a) => (
            <tr key={a.id}>
              <td>
                <b className="initial">{a.initials}</b>
                <strong>{a.patient}</strong>
              </td>
              <td>{a.id}</td>
              <td>{a.dept}</td>
              <td>{a.time}</td>
              <td>
                <Badge status={a.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
