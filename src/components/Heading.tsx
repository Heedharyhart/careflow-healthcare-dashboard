import type { ReactNode } from "react";

type HeadingProps = {
  eyebrow: string;
  title: string;
  desc: string;
  action?: ReactNode;
};

export default function Heading({ eyebrow, title, desc, action }: HeadingProps) {
  return (
    <div className="heading">
      <div>
        <small>{eyebrow}</small>
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
      {action}
    </div>
  );
}
