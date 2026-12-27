/** Keeps the shared layout wrapper used by pages without hiding content behind animation. */
export default function Reveal({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  return <Tag className={className}>{children}</Tag>;
}
