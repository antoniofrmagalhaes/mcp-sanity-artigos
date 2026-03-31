type SectionDividerProps = Readonly<{
  className?: string;
  parentSectionKey?: string;
  simple?: boolean;
  visibleByDefault?: boolean;
}>;

export default function SectionDivider({
  className = "",
  parentSectionKey,
  simple = false,
  visibleByDefault = false,
}: SectionDividerProps) {
  if (simple) {
    return (
      <div
        aria-hidden="true"
        data-divider-for={parentSectionKey}
        data-default-divider-visible={visibleByDefault ? "true" : "false"}
        className={`config-divider-simple mx-auto h-px w-full max-w-[1280px] bg-[rgba(203,170,139,0.65)] ${className}`.trim()}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      data-divider-for={parentSectionKey}
      data-default-divider-visible={visibleByDefault ? "true" : "false"}
      className={`config-divider-root mx-auto flex w-full max-w-7xl items-center ${className}`.trim()}
    >
      <div className="config-divider-line h-px flex-1 bg-[rgba(203,170,139,0.65)]" />
      <div className="config-divider-mark relative mx-3 h-6 w-8 shrink-0">
        <div className="config-divider-mark-outer absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rotate-45 border-b border-r border-[rgba(203,170,139,0.85)]" />
        <div className="config-divider-mark-inner absolute left-1/2 top-1.75 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b border-r border-[var(--color-lightness)]" />
      </div>
      <div className="config-divider-line h-px flex-1 bg-[rgba(203,170,139,0.65)]" />
    </div>
  );
}
