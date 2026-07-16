export function SpecificationsCard({ specs }: { specs: Array<[string, string]> }) {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-neutral-200 p-4">
      <table className="w-full table-fixed border-collapse text-xs">
        <colgroup>
          <col className="w-1/2" />
          <col className="w-1/2" />
        </colgroup>
        <tbody>
          {specs.map(([label, value], i) => (
            <tr key={label} className={i !== 0 ? "border-t border-neutral-100" : ""}>
              <td className="py-1.5 pr-2 text-neutral-500">{label}</td>
              <td className="py-1.5 text-right font-medium text-brand-black">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
