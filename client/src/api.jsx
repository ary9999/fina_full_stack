// Backend URL from the .env file
const API_URL = import.meta.env.VITE_API_URL;

// GET all medications
export async function getMedications() {
    const res = await fetch(`${API_URL}/api/medications`);
    if (!res.ok) throw new Error('GET failed');
    return res.json();
}

// POST a new medication
export async function addMedication(medication) {
    const res = await fetch(`${API_URL}/api/medications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(medication)
    });
    if (!res.ok) throw new Error('POST failed');
    return res.json();
}