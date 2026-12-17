/** Status pip shared by the register list, receipt cards and archive preview.
    Shape carries the status too (circle / triangle / square), so it never
    depends on colour alone. */
export default function StatusDot({
  status,
}: {
  status: "expired" | "soon" | "active"
}) {
  const tone =
    status === "expired"
      ? "bg-signal"
      : status === "soon"
        ? "bg-warn [clip-path:polygon(50%_0,100%_100%,0_100%)]"
        : "bg-ok rounded-full"
  return <span className={`inline-block w-2.5 h-2.5 shrink-0 ${tone}`} aria-hidden />
}
