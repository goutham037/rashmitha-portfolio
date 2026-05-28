type SectionLabelProps = {
  children: React.ReactNode;
};

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
      {children}
    </p>
  );
}
