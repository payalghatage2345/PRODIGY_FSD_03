# 🛒 Prodigy Store — Local E-Commerce Website

> **Prodigy InfoTech Internship — Task 03**
> Full-Stack MERN E-Commerce Application with JWT Authentication, Admin Dashboard, Cart, Orders & more.

---

## 📸 Features

### 👤 User Features
- Register & Login with JWT Authentication
- Browse & Search Products
- Filter by Category, Sort by Price / Name / Rating
- Product Detail Pages
- Shopping Cart (Add, Update Qty, Remove, Clear)
- Checkout with Shipping Address & Payment Method
- Order History & Order Detail with live status tracking
- Cancel Orders (Processing/Confirmed status)
- User Profile Management & Password Change

### 🔑 Admin Features
- Admin Dashboard with Stats (Revenue, Orders, Products, Users)
- Product CRUD (Create, Edit, Delete, Toggle Featured/Active)
- Order Management (View, Update Status & Payment)
- User Management (View, Activate/Deactivate, Role Toggle)

---

## 🏗️ Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, Vite, Tailwind CSS        |
| Backend   | Node.js, Express.js                 |
| Database  | MongoDB Atlas (Mongoose ODM)        |
| Auth      | JWT (jsonwebtoken), bcryptjs        |
| UI Icons  | react-icons                         |
| Toasts    | react-hot-toast                     |
| Routing   | React Router DOM v6                 |
| HTTP      | Axios                               |

---

## 📁 Project Structure

```
PRODIGY_FSD_03/
├── backend/
│   ├── config/          # MongoDB connection
│   ├── controllers/     # Business logic
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   └── adminController.js
│   ├── middleware/      # JWT auth, error handling
│   ├── models/          # Mongoose schemas
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/          # Express routers
│   ├── seeder.js        # DB seed script
│   ├── server.js        # Express entry point
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/   # AdminLayout
│   │   │   └── common/  # Navbar, Footer, ProductCard, etc.
│   │   ├── context/     # AuthContext, CartContext
│   │   ├── pages/
│   │   │   ├── admin/   # Dashboard, Products, Orders, Users
│   │   │   └── user/    # Home, Products, Cart, Checkout, etc.
│   │   └── utils/       # Axios API helpers
│   ├── .env.example
│   ├── vercel.json
│   └── package.json
│
├── postman/
│   └── ProdigyStore.postman_collection.json
├── render.yaml
├── .gitignore
├── package.json         # Root — runs both concurrently
└── README.md
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0
- MongoDB Atlas account (free tier works)

### 1. Clone / Unzip the project
```bash
cd PRODIGY_FSD_03
```

### 2. Install ALL dependencies
```bash
npm run install:all
```

### 3. Configure Backend Environment
```bash
cd backend
cp .env.example .env
```
Edit `backend/.env` and add your **MongoDB Atlas URI**:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/prodigy_store
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```

### 4. Seed the database (optional but recommended)
```bash
npm run seed
```
This creates:
- **Admin:** `admin@prodigystore.com` / `Admin@123`
- **User:** `user@prodigystore.com` / `User@123`
- **12 sample products** across all categories

### 5. Start Development Servers
```bash
npm run dev
```
This runs **backend** (port 5000) and **frontend** (port 5173) concurrently.

| Service  | URL                        |
|----------|----------------------------|
| Frontend | http://localhost:5173      |
| Backend  | http://localhost:5000      |
| API      | http://localhost:5000/api  |
| Health   | http://localhost:5000/api/health |

---

## 🗄️ MongoDB Atlas Setup

1. Go to [https://cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a free cluster (M0 tier)
3. Create a database user with read/write access
4. Whitelist your IP (or use `0.0.0.0/0` for development)
5. Click **Connect → Drivers → Copy connection string**
6. Replace `<password>` and paste in `backend/.env` as `MONGODB_URI`

---

## 📮 API Endpoints

Import `postman/ProdigyStore.postman_collection.json` into Postman.

### Auth
| Method | Endpoint                    | Access  |
|--------|-----------------------------|---------|
| POST   | /api/auth/register          | Public  |
| POST   | /api/auth/login             | Public  |
| GET    | /api/auth/profile           | Private |
| PUT    | /api/auth/profile           | Private |
| PUT    | /api/auth/change-password   | Private |

### Products
| Method | Endpoint                    | Access  |
|--------|-----------------------------|---------|
| GET    | /api/products               | Public  |
| GET    | /api/products/:id           | Public  |
| GET    | /api/products/categories    | Public  |
| GET    | /api/products/admin/all     | Admin   |
| POST   | /api/products               | Admin   |
| PUT    | /api/products/:id           | Admin   |
| DELETE | /api/products/:id           | Admin   |

### Cart
| Method | Endpoint                    | Access  |
|--------|-----------------------------|---------|
| GET    | /api/cart                   | Private |
| POST   | /api/cart                   | Private |
| PUT    | /api/cart/:productId        | Private |
| DELETE | /api/cart/:productId        | Private |
| DELETE | /api/cart/clear             | Private |

### Orders
| Method | Endpoint                    | Access  |
|--------|-----------------------------|---------|
| POST   | /api/orders                 | Private |
| GET    | /api/orders/my              | Private |
| GET    | /api/orders/:id             | Private |
| PUT    | /api/orders/:id/cancel      | Private |
| GET    | /api/orders/admin/all       | Admin   |
| PUT    | /api/orders/:id/status      | Admin   |
| GET    | /api/orders/admin/stats     | Admin   |

---

## ☁️ Deployment

### Backend → Render.com
1. Push to GitHub
2. Create new **Web Service** on [render.com](https://render.com)
3. Connect your repository
4. Set **Root Directory**: `backend`
5. **Build Command**: `npm install`
6. **Start Command**: `npm start`
7. Add environment variables in Render dashboard:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `CORS_ORIGIN` = your Vercel frontend URL

### Frontend → Vercel
1. Push to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Set **Root Directory**: `frontend`
4. **Framework Preset**: Vite
5. Add environment variable:
   - `VITE_API_URL` = your Render backend URL + `/api`
6. Update `frontend/src/utils/api.js` baseURL to use `import.meta.env.VITE_API_URL`

---

## 🧪 Available Scripts

| Command                 | Description                          |
|-------------------------|--------------------------------------|
| `npm run install:all`   | Install all dependencies             |
| `npm run dev`           | Start both backend + frontend        |
| `npm run dev:backend`   | Start backend only                   |
| `npm run dev:frontend`  | Start frontend only                  |
| `npm run build`         | Build frontend for production        |
| `npm run seed`          | Seed database with sample data       |
| `npm start`             | Start backend in production mode     |

---

## 🔒 Security Notes

- All passwords hashed with **bcryptjs** (salt rounds: 12)
- JWT tokens expire in 7 days
- Admin routes protected by role-based middleware
- Cart and order routes require valid JWT
- Input validation with **express-validator**
- CORS restricted to allowed origins

---

## 👨‍💻 Author

Built by **[Your Name]** for **Prodigy InfoTech Internship — Full Stack Development Track — Task 03**

---

## 📄 License

MIT © 2024 Prodigy InfoTech
