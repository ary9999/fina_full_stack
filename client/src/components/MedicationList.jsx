// MedicationList.jsx · built by Priya (Lists team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   medications             array      REQUIRED, the medications to show
//               onTogglePrescription   function   optional, passed on to every MedicationCard
//               onDelete          function   optional, passed on to every MedicationCard
//   Calls out:  nothing itself; each MedicationCard calls the functions.
// ------------------------------------------------------------------
import MedicationCard from './MedicationCard.jsx'

export default function MedicationList({ medications, onTogglePrescription, onDelete }) {
  if (medications.length === 0) {
    return <p className="empty">No medications to show.</p>
  }

  return (
    <div className="medication-list">
      {medications.map((medication) => (
        <MedicationCard
          key={medication._id}
          medication={medication}
          onTogglePrescription={onTogglePrescription}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
