# 🔍 Low-Level Design (LLD) — Real-Time Polling Backend (Updated)

> This document describes the concrete, implementation-level details for the realtime polling backend (`/voting` API prefix). It assumes Node.js + Express + Prisma + PostgreSQL + Socket.IO and JWT-based auth.

---

## 1. Folder Structure
```
src/
├── config/                # DB clients, env loader, constants
├── middlewares/           # AuthMiddleware, ErrorHandler, Validate
├── services/              # Business logic
│    ├── AuthService.js
│    ├── UserService.js
│    ├── PollService.js
│    └── VoteService.js
├── controllers/           # Controllers call services and return responses
│    ├── AuthController.js
│    ├── UserController.js
│    ├── PollController.js
│    └── VoteController.js
├── routes/                # Route definitions (prefix /voting)
│    ├── authRoutes.js
│    ├── userRoutes.js
│    ├── pollRoutes.js
│    └── voteRoutes.js
├── sockets/               # SocketServer (singleton) + handlers
├── prisma/                # Prisma schema + migrations
├── utils/                 # logger, response helpers, validators
└── index.js               # server + socket bootstrap (listen on 0.0.0.0)
```

---

## 2. API Routes (prefix: `/voting`)
> All JSON bodies & responses use `application/json`. Protected routes require `Authorization: Bearer <JWT>` header.

### Auth
- `POST /voting/auth/register`
- `POST /voting/auth/login`

### Polls
- `POST /voting/polls` — create poll (protected)
- `GET /voting/polls` — list polls
- `GET /voting/polls/:id` — poll detail with options and vote counts

### Votes
- `POST /voting/votes` — cast or update vote (protected)

---

## 3. Middleware
- **AuthMiddleware** — JWT validation
- **ValidationMiddleware** — request body validation
- **ErrorMiddleware** — centralized error handling

---

## 4. Services

### AuthService
- `register(name, email, password)`
- `login(email, password)`

### PollService
- `createPoll(userId, question, options[])`
- `getPollById(pollId)`
- `getAllPolls()`

### VoteService
- `castVote(userId, pollOptionId)` — atomic with upsert
- `getResults(pollId)`

---

## 5. WebSocket Design (Socket.IO)

- `join_poll` — client joins a poll room
- `leave_poll` — client leaves a poll room
- `poll_update` — broadcast authoritative poll results

---

## 6. Data models / Prisma notes
- `User`, `Poll`, `PollOption`, `Vote`
- `@@unique([userId, pollId], name: "unique_user_poll_vote")`
- Indexes: `pollId`, `userId`, `pollOptionId`

---

## 7. Sequence (cast vote)
1. Client sends `POST /voting/votes`
2. AuthMiddleware verifies JWT
3. VoteController → VoteService.castVote
4. Prisma upsert on `unique_user_poll_vote`
5. Socket broadcast `poll_update`

---

## 8. Error handling & edge cases
- Invalid pollOption → `400`
- Unauthorized vote → `401/403`
- Atomic upsert prevents race conditions

---

## 9. Payload examples

### `poll_update`
```json
{
  "pollId": 17,
  "options": [
    { "id": 101, "text": "JavaScript", "votes": 9 },
    { "id": 102, "text": "Python", "votes": 3 }
  ]
}
```

### `GET /voting/polls/:id`
```json
{
  "id": 17,
  "question": "Favorite language?",
  "options": [
    { "id": 101, "text": "JavaScript", "votes": 9 },
    { "id": 102, "text": "Python", "votes": 3 }
  ],
  "creator": { "id": 1, "name": "Alice" },
  "isPublished": true
}
```

---

## 10. Performance & scaling
- Use `_count` for vote totals
- Pagination for poll lists
- Redis adapter for Socket.IO in multi-instance
- Caching for hot polls

---

## 11. Testing
- Unit tests for VoteService upsert
- Integration tests for poll creation, voting, and socket broadcast
- Manual test with multiple clients listening to same poll
```