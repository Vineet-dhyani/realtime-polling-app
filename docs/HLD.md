# 🏗️ High-Level Design (HLD) - Real-Time Polling Backend

## 1. System Overview

The system is a **real-time polling application backend** that enables:

* 🔑 User registration & login with JWT authentication
* 📊 Poll creation with multiple options (by authenticated users)
* 🗳️ Voting on polls (one vote per user per poll)
* ⚡ Real-time broadcasting of poll results via WebSockets

---

## 2. Architecture
* **Backend Layer** (Node.js + Express.js + Socket.IO)

  * RESTful APIs: Auth, Polls, Votes
  * Middleware: Authentication, Error handling, Validation
  * Services: Business logic abstraction
  * WebSocket server for real-time updates

* **Database Layer** (PostgreSQL + Prisma ORM)

  * Relational schema with enforced constraints
  * Efficient queries with indexes
  * Prisma ORM ensures type safety and migrations

---

## 3. Component Diagram

```
    ┌───────────────┐
    │    Clients    │
    │ (Web / Mobile)│
    └───────▲───────┘
            │
 REST API + WebSocket
            │
    ┌───────┴────────┐
    │   Express.js    │
    │  ─ Routes       │
    │  ─ Controllers  │
    │  ─ Middleware   │
    │  ─ Services     │
    │  ─ Socket.IO    │
    └───────┬────────┘
            │
       Prisma ORM
            │
    ┌───────┴────────┐
    │  PostgreSQL DB  │
    │  (Users, Polls, │
    │   Options,Votes)│
    └─────────────────┘
```

---

## 4. Database Schema

* **User**

  * `id (PK)`, `name`, `email (unique)`, `passwordHash`
* **Poll**

  * `id (PK)`, `question`, `isPublished`, `createdAt`, `updatedAt`, `creatorId (FK → User)`
* **PollOption**

  * `id (PK)`, `text`, `pollId (FK → Poll)`
* **Vote**

  * `id (PK)`, `userId (FK → User)`, `pollId (FK → Poll)`, `pollOptionId (FK → PollOption)`
  * **Unique Constraint**: `(userId, pollId)` → ensures one vote per poll per user

---

## 5. Key Flows

1. **Authentication**

   * Register: User signs up → password hashed → stored in DB
   * Login: Valid credentials → JWT issued
   * Auth middleware validates JWT for protected routes

2. **Poll Management**

   * Create Poll: Authenticated user creates a poll with multiple options
   * List Polls: Returns all published polls
   * Get Poll by ID: Returns poll with options and live results

3. **Voting**

   * Cast Vote: User casts or updates their vote
   * Duplicate votes prevented via unique constraint `(userId, pollId)`

4. **Real-Time Updates**

   * Clients join poll-specific WebSocket rooms (`poll_<id>`)
   * When a vote is cast, updated results are broadcast only to that room

---

## 6. Non-Functional Requirements

* **Scalability**

  * WebSocket rooms with `Socket.IO` → easy horizontal scaling using Redis Pub/Sub

* **Security**

  * JWT authentication for protected APIs
  * Passwords hashed with bcrypt
  * Database constraints enforce data integrity

* **Performance**

  * Indexed fields (`pollId`, `userId`) for fast queries
  * Prisma handles optimized SQL generation

* **Maintainability**

  * Modular folder structure (controllers, services, routes, middleware, sockets)
  * Centralized error handling
  * Separation of concerns for clean codebase
