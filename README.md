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
├── config/ # DB & env setup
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

### 1. Clone Repo
    ```bash
    git clone https://github.com/YOUR_USERNAME/move37-realtime-polling.git
    cd move37-realtime-polling

2. Install Dependencies
    npm install

3. Configure Environment
    DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/move37_polling_dev?schema=public"
    JWT_SECRET="supersecret"
    PORT=4000

4. Run Prisma Migrations
    npx prisma migrate dev --name init

5. Start Server
   npm run dev





📌 API Endpoints
Auth

POST /api/auth/register → Register user

POST /api/auth/login → Login user

Polls

POST /api/polls → Create a poll

GET /api/polls/:id → Get poll with options

GET /api/polls → List polls

Votes

POST /api/votes → Cast a vote

🔌 WebSocket Events

join_poll:<pollId> → Join a poll room

poll_update:<pollId> → Receive real-time poll results
