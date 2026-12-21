import Link from "next/link";

type ToolCardProps = {
  number: string;
  title: string;
  description: string;
  icon: string;
  href?: string;
  status?: "available" | "building" | "planned";
};

export function ToolCard({ number, title, description, icon, href = "/tools", status = "planned" }: ToolCardProps) {
  const content = <>
    <div className="tool-card-top"><span className="tool-icon" aria-hidden="true">{icon}</span>
      <span className={`status-pill status-${status}`}>{status === "available" ? "Available" : status === "building" ? "Building" : "Planned"}</span></div>
    <span className="tool-number">{number}</span><h3>{title}</h3><p>{description}</p><span className="tool-card-arrow" aria-hidden="true">↗</span>
  </>;
  if (status === "available") return <Link className="tool-card" href={href}>{content}</Link>;
  return <article className="tool-card tool-card-disabled" aria-label={`${title}, planned`}>{content}</article>;
}