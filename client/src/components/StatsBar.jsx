// StatsBar.jsx · built by Maya (UI team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   medications   array   REQUIRED, ALL the medications in the store
//   Calls out:  nothing (display only)
//   It works the numbers out itself from the array it is given.
// ------------------------------------------------------------------
export default function StatsBar({ medications }) {
  const prescriptionRequired = medications.filter((medication) => medication.prescriptionRequired).length
  const totalQuantity = medications.reduce((sum, medication) => sum + medication.quantity, 0)
  const average = medications.length === 0 ? 0 : Math.round(totalQuantity / medications.length)

  return (
    <section className="panel">
      <h2>Inventory stats</h2>
      <div className="stats">
        <div className="stat"><strong>{prescriptionRequired}</strong><span>prescription</span></div>
        <div className="stat"><strong>{medications.length - prescriptionRequired}</strong><span>OTC</span></div>
        <div className="stat"><strong>{totalQuantity}</strong><span>units in stock</span></div>
        <div className="stat"><strong>{average}</strong><span>average units</span></div>
      </div>
    </section>
  )
}
