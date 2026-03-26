# 🛒 SmartCart-AI

SmartCart-AI is a full-stack AI-powered e-commerce platform built using the MERN stack. It integrates an intelligent chatbot for product assistance, secure authentication, and online payment functionality, providing a modern and scalable shopping experience.

---

## 🚀 Features

- 🔐 JWT-based Authentication (Login/Register)
- 🤖 AI Chatbot for product suggestions
- 🛍️ Product listing and management
- 🛒 Cart functionality with dynamic updates
- 💳 Stripe Payment Integration
- 🧑‍💼 Admin Dashboard for product management
- 🎤 Voice-enabled search (optional)
- 📱 Fully responsive modern UI

---

## 🛠️ Tech Stack

**Frontend:** React, Tailwind CSS, Redux Toolkit, Axios  
**Backend:** Node.js, Express.js  
**Database:** MongoDB, Mongoose  
**Authentication:** JWT, bcryptjs  
**AI Integration:** OpenAI API  
**Payments:** Stripe  
**Deployment:** Vercel, Render, MongoDB Atlas  

---

## 📂 Folder Structure


SmartCart-AI/
│
├── client/
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ ├── redux/
│ │ └── App.jsx
│
├── server/
│ ├── models/
│ ├── controllers/
│ ├── routes/
│ └── index.js
│
└── README.md


---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/mansi-katiyar/Smart-Cart-Ecommerce-Website.git
cd Smart-Cart-Ecommerce-Website
2️⃣ Setup Backend
cd server
npm install
npm run dev
3️⃣ Setup Frontend
cd client
npm install
npm run dev
🔑 Environment Variables

Create a .env file inside the server folder:

PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
OPENAI_API_KEY=your_openai_key
STRIPE_SECRET_KEY=your_stripe_key
🌐 Deployment
Frontend: Vercel
Backend: Render
Database: MongoDB Atlas
📌 Future Enhancements
Advanced AI recommendation system
Order tracking system
Email notifications
User reviews & ratings
👩‍💻 Author

Mansi Katiyar

Full Stack Developer | AI Enthusiast
GitHub: https://github.com/mansi-katiyar
