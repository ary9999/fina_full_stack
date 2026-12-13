// AddMedicationForm.jsx · built by Leo (Forms team)
// ------------------------------------------------------------------
// CONTRACT
//   Props in:   onAdd   function   REQUIRED
//   Calls out:  onAdd({ name, manufacturer, quantity, prescriptionRequired })
//               quantity is a Number, prescriptionRequired is a Boolean.
//               onAdd may be async. If it returns (or resolves to) true,
//               the form clears its boxes; otherwise it keeps them, so
//               the user does not lose what they typed.
// ------------------------------------------------------------------
import { useState } from 'react'

export default function AddMedicationForm({ onAdd }) {
  const [name, setName] = useState('')
  const [manufacturer, setManufacturer] = useState('')
  const [quantity, setQuantity] = useState('')
  const [prescriptionRequired, setPrescription] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const saved = await onAdd({ name, manufacturer, quantity: Number(quantity), prescriptionRequired })
    if (saved === true) {
      setName('')
      setManufacturer('')
      setQuantity('')
      setPrescription(false)
    }
  }

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <h2>Add a medication</h2>
      <label>
        Name
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
      </label>
      <label>
        Manufacturer
        <input type="text" value={manufacturer} onChange={(e) => setManufacturer(e.target.value)} required />
      </label>
      <label>
        Quantity
        <input type="number" min="0" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
      </label>
      <label className="check">
        <input type="checkbox" checked={prescriptionRequired} onChange={(e) => setPrescription(e.target.checked)} />
        Prescription required
      </label>
      <button type="submit">Add medication</button>
    </form>
  )
}
