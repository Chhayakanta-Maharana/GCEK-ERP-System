# GCEK ERP System — Interview Preparation Guide

**Purpose:** Explain the project end-to-end (frontend → backend) and prepare for technical interviews based on this codebase.

---

## 1. Elevator pitch (~30 seconds)

GCEK ERP is a college ERP web application: a **React (Vite) SPA** talks to a **Node.js Express REST API** backed by **MongoDB** (Mongoose). Users log in with **email OTP** or **Google OAuth**, receive a **JWT**, and land on **role-based dashboards** (Student, Faculty, HOD, Principal, Dean, Registrar). Modules cover users, timetable, courses, class sessions, attendance, results, semester results, feedback, notifications, leaves, notices, and related workflows.

---

## 2. Technology stack

| Layer | Technologies |
|-------|----------------|
| Frontend | React 19, Vite, React Router, Context API, axios, Tailwind-style UI |
| Backend | Express 5, Mongoose, JWT (jsonwebtoken), bcryptjs, Passport (Google OAuth20), express-session, CORS |
| Database | MongoDB |
| Static assets | Express serves `/uploads` for documents |

---

## 3. Frontend architecture

### Bootstrap

- **`src/main.jsx`** — mounts `<App />` with React `StrictMode`.
- **`src/App.jsx`** — wraps the app in `BrowserRouter`, `ThemeProvider`, `ModalProvider`, `UserProvider`, and defines **all routes** (`/`, `/login`, `/signin`, `/oauth-success`, role dashboards, `/messages`, `/terms`, catch-all).

### Global auth state — `UserContext`

- Holds **`user`**, **`loading`**, **`login`**, **`logout`**, **`updateUser`**.
- On mount: if `localStorage` has **`token`**, calls **`GET /api/auth/profile`** with header **`Authorization: Bearer <token>`** and maps the response into `user`. On failure, removes the token.
- **`login(userData)`** — sets context state after successful login/OAuth.
- **`logout()`** — **`POST /api/auth/logout`** (with Bearer token), then clears `user`, `localStorage` token, and `sessionStorage`.

### Route protection — `ProtectedRoute`

1. While **`loading`** — show a loading spinner (session restore).
2. If no authenticated user — **`Navigate`** to **`/login`** (optional `state.from` for return URL).
3. If **`allowedRoles`** is set and `user.role` is not allowed — redirect to that role’s dashboard (not necessarily login).

**Interview point:** This is **UX-level RBAC**. Real enforcement belongs on the API.

### Typical API calls from the UI

Components use **axios** with base URL often **`http://localhost:5000`** (production setups typically use an env-based **`VITE_API_URL`** and a shared axios instance).

---

## 4. Backend architecture

### `server.js` (middleware order)

1. **`dotenv`** — environment variables.
2. **`cors`** — allowed origins (e.g. `localhost:5173`, Vercel frontend), **`credentials: true`**.
3. **`express.json()`** — JSON body parsing.
4. **`express-session`** + **`passport.initialize()`** + **`passport.session()`** — supports OAuth callback flow.
5. **MongoDB** — `mongoose.connect(process.env.MONGO_URI)`.
6. **Route prefixes:** `/api/auth`, `/api/users`, `/api/timetable`, `/api/courses`, `/api/class-sessions`, `/api/attendance`, etc.
7. **Static:** `/uploads` for uploaded files.

### Router → controller pattern

- **`routes/*.js`** — maps HTTP methods and paths to controller functions; attaches **`protect`** / **`authorize`** where needed.
- **`controllers/*.js`** — validation, business logic, Mongoose queries, JSON responses and HTTP status codes.

### JWT middleware — `middleware/authMiddleware.js`

- **`protect`** — reads **`Authorization: Bearer <token>`**, **`jwt.verify`**, loads **`User`** by id (excluding password), sets **`req.user`**, calls **`next()`**. On failure → **401**.
- **`authorize(...roles)`** — after `protect`, ensures **`req.user.role`** is in the allowed list → else **403**.

---

## 5. Authentication flows (what to explain verbally)

### A. Email OTP login (common in `Login.jsx`)

1. **`POST /api/auth/otp-login-request`** — validates identity (e.g. Student vs `Student` collection; Faculty/HOD/Principal/Dean vs `User`), stores OTP + expiry, sends email.
2. **`POST /api/auth/otp-login-verify`** — validates OTP; for students may **create or sync** a **`User`** record for JWT; returns **`token`** + user fields.
3. Frontend stores **`token`** in **`localStorage`**, calls **`login()`**, navigates to the correct dashboard by **`role`**.

### B. Legacy password + OTP (`login`, `verifyOtp`)

Login sends OTP after password check; verify issues JWT and returns user fields. Staff roles may trigger **staff attendance** auto-marking on successful verification.

### C. Google OAuth

1. **`GET /api/auth/google`** — Passport starts OAuth with Google.
2. **`GET /api/auth/google/callback`** — Passport loads/creates **`User`**; **`googleCallback`** signs JWT and **redirects** to frontend **`/oauth-success`** with query params (`token`, `role`, `id`, ...).
3. **`OAuthSuccess.jsx`** reads params, saves token, **`login()`**, **`navigate`** to dashboard.

### D. Session restore

Any reload: **`UserContext`** → **`GET /api/auth/profile`** with Bearer token → repopulates **`user`**.

### E. Logout

**`POST /api/auth/logout`** with **`protect`** — updates user logged-in state on server; client clears storage and context.

---

## 6. Security topics (interview-ready)

- **Authentication vs authorization** — JWT proves *who* you are; **`authorize`** controls *what* you can do.
- **Password storage** — bcrypt hashing; never return passwords from API (`select("-password")`).
- **JWT tradeoffs** — convenient for SPA; storing in **`localStorage`** raises **XSS** concerns; alternatives include **httpOnly cookies** + CSRF protections (be ready to discuss tradeoffs).
- **CORS** — browser enforces; backend must list correct **`origin`** when frontend and API are on different hosts.
- **OAuth** — server-side redirect flow; SPA receives token via redirect to **`/oauth-success`** (query params); production should minimize sensitive data in URLs where possible.

---

## 7. Example vertical slice: class sessions

- **Routes:** `GET /`, `POST /`, `PUT /:id`, `DELETE /:id` under **`/api/class-sessions`**.
- **Controller:** Validates **`facultyId`**, **`subject`**, etc.; **`ClassSession`** Mongoose model; list filters by query params; update/delete may check **`facultyId`** matches document owner.

Use this pattern to describe **any** module: **route → controller → model → response**.

---

## 8. Data model talking points

- **`User`** — primary auth profile (roles, department, semester, teaching assignments, etc.).
- **`Student`** — academic/registry data; OTP student login may validate against **`Student`** then ensure a **`User`** exists for JWT (**dual model** — explain *why*: registrar data vs login identity).

---

## 9. Deployment & configuration

- Frontend often on **Vercel**; API on **Render** or similar; **`MONGO_URI`**, **`JWT_SECRET`**, **`FRONTEND_URL`**, **`BACKEND_URL`**, Google OAuth keys in env.
- Session cookies may use **`secure`** and **`sameSite: "none"`** for cross-site HTTPS deployments.

---

## 10. One-minute “full request path” script

User clicks an action in React → **axios** sends HTTP to **`/api/...`** → Express **router** → optional **`protect`** / **`authorize`** → **controller** runs validation → **Mongoose** reads/writes **MongoDB** → JSON response → React updates **state** or refetches lists.

---

# Interview question bank (with focus areas)

Use these to practice concise answers (60–90 seconds each). Focus areas suggest *what* to cover—not full scripts.

### Architecture & workflow

1. Walk through opening the app with a token still in `localStorage` after a day. *(Session restore, `/profile`, loading gate.)*
2. How does React Router structure public vs protected routes? (`Routes`, `ProtectedRoute`, `allowedRoles`.)
3. Why is backend authorization not optional if the UI already checks roles? *(Security, direct API calls, Postman.)*
4. Explain middleware order in `server.js` and why it matters.

### Auth & security

5. How does JWT authentication work in your API? *(Bearer header, verify, load user, `req.user`.)*
6. What do you store in the JWT payload and why keep it small?
7. Describe the OTP login flow from button click to dashboard. *(otp-login-request → email → otp-login-verify → token.)*
8. How does Google OAuth work with a SPA? *(Redirect, callback, redirect to `/oauth-success`, store token.)*
9. What is Passport’s role vs JWT for day-to-day API calls?
10. Risks of JWT in `localStorage` and mitigations. *(XSS, CSP, token lifetime, httpOnly cookies.)*
11. Why bcrypt for passwords?

### API & Express

12. Router vs controller responsibilities.
13. How would you add pagination to a list endpoint? *(limit/skip, page query.)*
14. Typical HTTP status codes you return (400, 401, 403, 404, 500) and when.

### MongoDB & Mongoose

15. Why MongoDB for this project? (Give your honest rationale: flexibility, document shape, team familiarity.)
16. `find` vs `findOne` vs `findById`.
17. How would you index a field queried often (e.g. `email`)?

### React

18. Why Context for user state?
19. What does `ProtectedRoute` prevent?
20. How do you avoid flashing the login page during session restore? (`loading` flag.)

### DevOps / production

21. How would you deploy frontend and backend separately?
22. What is CORS and what breaks when misconfigured?
23. How would you centralize the API base URL for dev/staging/prod?

### Behavioral

24. Hardest bug or feature in this project — STAR format (Situation, Task, Action, Result).
25. How would you onboard a new developer to this repo? *(Start at `server.js`, `authMiddleware`, one feature slice.)*

---

## Quick drills (practice out loud)

- Full OTP + JWT flow in under 90 seconds.
- One CRUD feature: route → controller → model.
- Why RBAC on the server.
- OAuth redirect flow vs JSON-only login.

---

*Generated for the GCEK ERP System codebase. Align answers with the actual files you ship (`routes`, `controllers`, `UserContext`, `ProtectedRoute`).*
