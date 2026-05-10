# 🎓 ComplaintsHub - Online Complaint Management System

A full-stack MERN application for managing college complaints with student and admin portals.

## 🌟 Features

### Student Features
- 📝 Submit complaints with category, priority & location
- 📋 View all personal complaints with filters
- 🔍 Track any complaint by Complaint ID
- 💬 View admin responses in real-time
- 📊 Dashboard with complaint statistics

### Admin Features
- 📊 Dashboard with analytics (totals, category breakdown)
- 📋 Manage all complaints with search & filters
- 💬 Respond to complaints with rich response panel
- ⚡ Quick status updates (Pending → In Progress → Resolved/Rejected)
- 🗂️ Full CRUD for complaint categories with emoji icons
- 👥 View student details

### Categories Included
🏠 Hostel Complaints | 🔧 College Maintenance | 📚 Academic Issues |
🍽️ Cafeteria & Food | 🚌 Transportation | 📖 Library |
⚽ Sports & Gym | 📶 Wi-Fi & Internet | 📝 Examination | 📋 Other

---

## 🛠️ Tech Stack
- **Frontend**: React 18, React Router v6, Axios, React Toastify
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Auth**: JWT (JSON Web Tokens) + bcryptjs

---

## 🚀 Setup & Installation

### Prerequisites
- Node.js v16+
- MongoDB (local or MongoDB Atlas)
- npm

### Step 1: Clone & Install

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Step 2: Configure Backend

```bash
cd backend
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/complaint_system
JWT_SECRET=change_this_to_a_secure_random_string
```

For MongoDB Atlas:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/complaint_system
```

### Step 3: Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### Step 4: Access the App
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

---

## 🔐 Default Credentials

The app auto-seeds demo accounts on first run:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@college.edu | admin123 |
| Student | student@college.edu | student123 |

> ⚠️ **Change these credentials in production!**

---

## 📁 Project Structure

```
complaint-system/
├── backend/
│   ├── models/          # Mongoose models (User, Complaint, Category)
│   ├── routes/          # Express routes (auth, complaints, admin, categories)
│   ├── middleware/       # JWT auth middleware
│   ├── seedData.js      # Auto-seed default data
│   ├── server.js        # Express app entry point
│   └── .env.example     # Environment variables template
│
└── frontend/
    ├── public/
    └── src/
        ├── components/   # Reusable components (Navbar, StatusBadge)
        ├── context/      # React Context (AuthContext)
        ├── pages/        # All page components
        │   ├── Login.js / Register.js
        │   ├── Dashboard.js
        │   ├── SubmitComplaint.js
        │   ├── MyComplaints.js
        │   ├── ComplaintDetail.js
        │   ├── TrackComplaint.js
        │   ├── AdminDashboard.js
        │   ├── AdminComplaints.js
        │   ├── AdminComplaintDetail.js
        │   └── AdminCategories.js
        ├── App.js        # Root with routing
        └── App.css       # Global styles
```

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register student |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get current user |

### Complaints (Student)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/complaints | Submit complaint |
| GET | /api/complaints/my | Get own complaints |
| GET | /api/complaints/:id | Get single complaint |
| GET | /api/complaints/track/:complaintId | Track by ID |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/admin/complaints | All complaints (with filters) |
| GET | /api/admin/stats | Dashboard statistics |
| PUT | /api/admin/complaints/:id/status | Update status |
| POST | /api/admin/complaints/:id/respond | Add response |

### Categories
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/categories | List categories |
| POST | /api/categories | Create (admin) |
| PUT | /api/categories/:id | Update (admin) |
| DELETE | /api/categories/:id | Deactivate (admin) |

---

## 🏭 Production Deployment

### Build Frontend
```bash
cd frontend
npm run build
```

### Environment Variables for Production
```
NODE_ENV=production
MONGO_URI=<your_atlas_uri>
JWT_SECRET=<strong_random_secret>
CLIENT_URL=https://yourdomain.com
```

### Serve Frontend from Backend
Add to `server.js`:
```javascript
const path = require('path');
app.use(express.static(path.join(__dirname, '../frontend/build')));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, '../frontend/build/index.html')));
```
