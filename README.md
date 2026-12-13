# CSIS 3380 — Pharmacy MERN mock practical exam

Practice scenario only, not the official final exam. Approximate rubric: backend 10, frontend 10, deployment 5. The UI is supplied, but its data is fake. The backend is intentionally NOT provided.

## Start
Extract the ZIP. Open pharmacy-exam-starter in VS Code. In the terminal:
```powershell
cd client
npm install
npm run dev
```
The component gallery should appear; its buttons intentionally only log to the console. No data is saved yet.

## Part A — Backend (10 marks)
Use the course API Generator to create an Express/Mongoose API, in a sibling directory called medication-api.
Connect to your own MongoDB Atlas practice database named pharmacy and collection medications. Use a private .env for MONGODB_URI. Do not share your connection string or commit it to GitHub.

Model: Medication. MongoDB generates _id. No custom numeric ID is needed for this practice.

| Field | Type | Validation |
| --- | --- | --- |
| name | String | required, non-empty |
| manufacturer | String | required, non-empty |
| quantity | Number | required, minimum 0 |
| prescriptionRequired | Boolean | default false |

Implement these endpoints; adapt the generator output if necessary:
| Method | Path | Expected successful response |
| --- | --- | --- |
| GET | /api/medications | 200, array |
| GET | /api/medications/:id | 200, matching medication |
| POST | /api/medications | 201, saved medication including _id |
| PUT | /api/medications/:id | 200, updated medication |
| DELETE | /api/medications/:id | 204, empty response |

Return a suitable 400 for invalid inputs and 404 for a valid ID that does not exist. Enable JSON requests and CORS. Test all operations in Postman and verify changes in Atlas. A test POST can use:
```json
{"name":"Sample Medication D","manufacturer":"East Labs","quantity":15,"prescriptionRequired":false}
```
Use only fictional inventory data; this is a coding exercise, not clinical medication management.

## Part B — Frontend (10 marks)
Do not replace the provided HTML/CSS or presentational components. Read component CONTRACT comments and TEAM-GUIDE.md.
- Add client/.env from .env.example, and create src/api.jsx to communicate with your backend.
- Replace the fake-data component gallery in App.jsx with a real integrated app.
- Load all medications, display them, and show errors/loading state.
- Make Add Medication save through POST and display the server's returned document.
- Make Delete remove the record through DELETE and update the screen after success.
- Make the mock prescription-category toggle update the Boolean using PUT.
- Make the filter buttons show all, prescription-required, or OTC inventory. Keep stats based on all records.
- Refresh after each operation to confirm persistence and correct display.

## Part C — Deployment (5 marks)
Use the professor's Vercel guide: one GitHub repo, two Vercel projects, root directories medication-api and client. Configure MONGODB_URI for the API and VITE_API_URL for the React project. Test the deployed API independently and then the live frontend. Never commit secrets.

The approximate marks are for practice only. No backend files, API helper, real state integration, credentials or solutions are included.
