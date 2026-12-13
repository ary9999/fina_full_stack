import { useState, useEffect } from 'react'
import { getMedications, addMedication } from './api.jsx'
import Header from './components/Header.jsx'
import AddMedicationForm from './components/AddMedicationForm.jsx'
import MedicationList from './components/MedicationList.jsx'
import StatsBar from './components/StatsBar.jsx'

export default function App() {

    // Store medications retrieved from the database
    const [medications, setMedications] = useState([])

    // GET medications
    async function loadMedications() {
        const data = await getMedications()
        setMedications(data)
    }

    // Load medications when the page opens
    useEffect(() => {
        loadMedications()
    }, [])

    // POST medication and refresh the list
    async function handleAdd(medication) {
        await addMedication(medication)
        await loadMedications()
        return true
    }

    // Connect the provided React components
    return (
        <>
            <Header title="Campus Pharmacy" count={medications.length} />

            <main>
                <div className="layout">
                    <div className="side">
                        <AddMedicationForm onAdd={handleAdd} />
                        <StatsBar medications={medications} />
                    </div>

                    <MedicationList medications={medications} />
                </div>
            </main>
        </>
    )
}