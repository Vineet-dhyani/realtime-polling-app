# 🗳️ Real-Time Polling Backend 

A backend service for a **real-time polling application** built with:
- **Node.js + Express.js**
- **PostgreSQL + Prisma ORM**
- **Socket.IO (WebSockets)**

This project allows:
- Users to register/login
- Users to create polls with multiple options
- Other users to cast votes
- Real-time updates for poll results via WebSockets

---

## 🚀 Tech Stack
- **Backend Framework**: Node.js with Express.js  
- **Database**: PostgreSQL  
- **ORM**: Prisma  
- **Real-time Communication**: Socket.IO  

---

## 📂 Folder Structure
src/
├── config/ # DB & environment setup
├── middlewares/ # Auth, Error handler
├── services/ # Business logic (UserService, PollService, VoteService)
├── controllers/ # Handle requests, call services
├── routes/ # API route definitions
├── sockets/ # WebSocket handlers
├── prisma/ # Prisma schema & migrations
├── utils/ # Helpers (logger, validation)
└── index.js # App entry point




---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repo
```bash
git clone https://github.com/YOUR_USERNAME/realtime-polling-app.git
cd realtime-polling-app

2️⃣ Install Dependencies
   npm install

3️⃣ Configure Environment
    Create a .env file in the project root:
    DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/realtime_polling?schema=public"
    JWT_SECRET="supersecret"
    PORT=4000

4️⃣ Run Prisma Migrations
   npx prisma migrate dev --name init

5️⃣ Start Server
   npm run dev



📌 API Endpoints
🔐 Auth

POST /voting/auth/register → Register user

POST /voting/auth/login → Login user

📊 Polls

POST /voting/polls → Create a poll (auth required)

GET /voting/polls/:id → Get poll with options

GET /voting/polls → List all polls

🗳️ Votes

POST /voting/votes → Cast a vote (auth required)

🔌 WebSocket Events

join_poll:<pollId> → Join a poll room

poll_update:<pollId> → Receive real-time poll results


📄 Documentation

HLD.md
 → High-Level Design

LLD.md
 → Low-Level Design