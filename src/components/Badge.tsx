type BadgeProps = {
  status: string;
};

export default function Badge({ status }: BadgeProps) {
  return (
    <span className={"badge " + status.toLowerCase().replace(" ", "-")}>
      {status}
    </span>
  );
}
