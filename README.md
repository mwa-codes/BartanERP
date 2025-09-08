# BartanERP

A full-stack ERP system for small aluminum manufacturing factories.

## Tech Stack
- **Backend:** FastAPI (Python), PostgreSQL (cloud), SQLite (local), JWT authentication
- **Frontend:** React (TypeScript), Tailwind CSS, PouchDB (offline/local-first storage and sync)

## Features
- Authentication (Login, Roles)
- Employee Management (CRUD + Attendance)
- Inventory Module (Raw Material, Finished Goods)
- Manufacturing Tracking (Processes like rolling, shaping, packing)
- Vendors and Purchases
- Customer Orders and Invoices
- Dashboard with production stats
- Reporting module (PDF export, graphs)

## Getting Started

### Backend
1. Create a Python virtual environment:
   ```zsh
   python3 -m venv venv
   source venv/bin/activate
   ```
2. Install dependencies:
   ```zsh
   pip install fastapi uvicorn sqlalchemy psycopg2-binary python-jose[cryptography] passlib[bcrypt]
   ```
3. Set up PostgreSQL and update `database.py` with your credentials.
4. Run the server:
   ```zsh
   uvicorn main:app --reload
   ```

### Frontend
1. Create React app:
   ```zsh
   npx create-react-app frontend --template typescript
   cd frontend
   npm install tailwindcss pouchdb axios
   npx tailwindcss init
   ```
2. Configure Tailwind in `tailwind.config.js` and import in `index.css`.
3. Start the app:
   ```zsh
   npm start
   ```

### Offline Sync
- The frontend uses PouchDB for local storage and syncs with the backend when online.

---

## Folder Structure
- `/backend` — FastAPI backend
- `/frontend` — React frontend
