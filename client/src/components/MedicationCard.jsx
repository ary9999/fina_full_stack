// MedicationCard.jsx · built by Priya (Lists team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   medication              object     { _id, name, manufacturer, quantity, prescriptionRequired }
//               onTogglePrescription   function   optional
//               onDelete          function   optional
//   Calls out:  onTogglePrescription(medication)   <- the WHOLE medication object
//               onDelete(medication._id)      <- only the id
//   A button only appears if its function was passed in.
// ------------------------------------------------------------------
export default function MedicationCard({ medication, onTogglePrescription, onDelete }) {
  return (
    <article className="medication-card">
      <span className={medication.prescriptionRequired ? 'badge prescriptionRequired' : 'badge otc'}>
        {medication.prescriptionRequired ? 'Prescription required' : 'OTC'}
      </span>
      <h3>{medication.name}</h3>
      <p>{medication.manufacturer}</p>
      <p>{medication.quantity} units</p>
      {(onTogglePrescription || onDelete) && (
        <div className="actions">
          {onTogglePrescription && (
            <button className="secondary" onClick={() => onTogglePrescription(medication)}>
              Mark as {medication.prescriptionRequired ? 'OTC' : 'prescription required'}
            </button>
          )}
          {onDelete && (
            <button className="danger" onClick={() => onDelete(medication._id)}>
              Delete
            </button>
          )}
        </div>
      )}
    </article>
  )
}
