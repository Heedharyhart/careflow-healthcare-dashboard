import type { ReactNode } from "react";

type StatProps = {
  label: string;
  value: string;
  delta: string;
  icon: ReactNode;
  kind: string;
};

export default function Stat({ label, value, delta, icon, kind }: StatProps) {
  return (
    <article className="stat">
      <div className="statline">
        <span>{label}</span>
        <b className={kind}>{icon}</b>
      </div>
      <strong>{value}</strong>
      <small>
        <em>{delta}</em> vs. last month
      </small>
    </article>
  );
}
