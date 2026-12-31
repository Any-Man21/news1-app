export default function Rates({ rates }) {
  if (!rates) return null;
  return (
    <section aria-labelledby="rates-title" className="mt-8 border-t border-line pt-6">
      <div className="flex items-baseline justify-between">
        <h2 id="rates-title" className="font-serif text-xl font-bold">Exchange rates</h2>
        <span className="text-sm text-muted">In taka, {rates.updated}</span>
      </div>
      <table className="mt-2 w-full text-[0.9375rem]">
        <tbody>
          {rates.rows.map((r) => (
            <tr key={r.name} className="border-b border-line last:border-0">
              <th scope="row" className="py-2 text-left font-normal">{r.name}</th>
              <td className="py-2 text-right font-semibold tabular-nums">{r.taka}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-xs text-muted"><a className="underline" href="https://www.exchangerate-api.com">Rates By Exchange Rate API</a></p>
    </section>
  );
}
