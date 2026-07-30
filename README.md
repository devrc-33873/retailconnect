# RetailConnect – E-Commerce & Order Management Platform

Full-stack MERN app: product catalog, cart, JWT auth, admin dashboard for orders/inventory.

## Stack
MongoDB · Express.js · React.js (Vite) · Node.js

## Structure
```
backend/   Express API (auth, products, orders)
frontend/  React app (Vite)
```

## Run locally
```bash
cd backend && npm install && cp .env.example .env && npm run dev
cd frontend && npm install && npm run dev
```

## Deploy
- **Backend** → Render / Railway (Web Service, root: `backend`, build: `npm install`, start: `node server.js`)
- **Frontend** → Vercel / Netlify (root: `frontend`, build: `npm run build`, output: `dist`)
- **Database** → MongoDB Atlas (free tier), paste connection string into `MONGO_URI`
- Set `VITE_API_URL` on the frontend host to your deployed backend URL

## API
- `POST /api/auth/register`, `POST /api/auth/login`
- `GET /api/products`, `POST /api/products` (admin)
- `POST /api/orders`, `GET /api/orders/my`, `GET /api/orders` (admin)
