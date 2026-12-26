# SpendWise — Expense Tracker

🌐 **Live Demo:** [SpendWise – Expense Tracker](https://spendwise-tracker-madi.netlify.app/)

A full-stack personal finance tracker built with MongoDB, Express, React and Node.js.

## Features
- JWT authentication (register, login, protected routes)
- Dashboard with total income, expenses and balance
- Add, edit and delete income/expense transactions
- Category breakdown pie chart and monthly income/expense bar chart
- Monthly summary and transaction filtering
- Responsive dashboard UI

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas connection string

## 1. Backend setup
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Set `MONGO_URI` and `JWT_SECRET` in `backend/.env`. The API runs on `http://localhost:5000`.

## 2. Frontend setup
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## API routes
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Current user |
| GET | `/api/transactions` | List transactions (optional `month=YYYY-MM`) |
| POST | `/api/transactions` | Create transaction |
| PUT | `/api/transactions/:id` | Update transaction |
| DELETE | `/api/transactions/:id` | Delete transaction |
| GET | `/api/transactions/summary` | Dashboard summary |

## Notes
- Do not commit your `.env` file.
- Change the JWT secret before deployment.
- This is a practical starter project; validate and test all flows before production deployment.
