/** A line that draws itself. `delay` is in milliseconds. */
export function Line({
  delay = 0,
  className = "h-px bg-rule",
}: {
  delay?: number;
  className?: string;
}) {
  return (
    <div aria-hidden="true" data-m="draw" data-d={delay} className={`origin-left ${className}`} />
  );
}
