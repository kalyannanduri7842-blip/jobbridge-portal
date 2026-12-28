# JobBridge — Java Full Stack Job Recruitment Portal

A traditional, clean-UI job recruitment portal built with **React 18, TypeScript, Vite, Bootstrap 5, Java 17, Spring Boot 3.4, Spring Security JWT, Flyway, and MySQL 8**.

## Project Structure
```text
├── backend/              # Spring Boot REST API, JWT Security, Flyway, Resume Storage
├── frontend/             # React + Vite + Bootstrap 5 Traditional UI
├── .env.example          # Database, JWT, CORS, and frontend API URL template
├── Dockerfile            # Backend container build for Render
├── render.yaml           # Render backend deployment blueprint
├── setup.bat             # Windows 11 setup check & test/build runner
├── start.bat             # Windows 11 CMD launcher (8080 + 5173)
├── stop.bat              # Stop JobBridge ports
└── status.bat            # Check running backend/frontend status
```

## Demo Credentials (BCrypt Hashed)
- **Admin:** `admin@gmail.com` / `Admin@123` → `/admin`
- **Job Seeker:** `jobseeker@gmail.com` / `Jobseeker@123` → `/job-seeker`

## Windows 11 CMD Execution
```cmd
cd /d "C:\Users\kalya\OneDrive\Desktop\Resume-PROJEcts\hr-managemtnt-system"
setup.bat
start.bat
```
- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:8080
- **Swagger UI:** http://localhost:8080/swagger-ui/index.html

## REST APIs Summary
- **Auth:** `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`
- **Jobs:** `GET /api/jobs`, `GET /api/jobs/{id}`, `POST /api/jobs`, `PUT /api/jobs/{id}`, `DELETE /api/jobs/{id}`, `PATCH /api/jobs/{id}/publish`, `PATCH /api/jobs/{id}/unpublish`, `PATCH /api/jobs/{id}/close`
- **Applications:** `POST /api/applications`, `GET /api/applications/my`, `GET /api/applications`, `GET /api/applications/{id}`, `PATCH /api/applications/{id}/status`, `GET /api/applications/{id}/resume`
- **Saved Jobs:** `POST /api/saved-jobs/{jobId}`, `DELETE /api/saved-jobs/{jobId}`, `GET /api/saved-jobs`
- **Notifications:** `GET /api/notifications`, `PATCH /api/notifications/{id}/read`, `PATCH /api/notifications/read-all`
- **Profiles:** `GET /api/profile`, `PUT /api/profile`, `POST /api/profile/resume`, `GET /api/profile/resume/{resumeId}`

## Deployment Preparation (Vercel + Render + Managed MySQL)
1. Provision MySQL 8 (e.g., Railway) and obtain JDBC URL, username, password.
2. Deploy `backend` via `Dockerfile` / `render.yaml` on Render setting `DB_URL`, `DB_USER`, `DB_PASSWORD`, `JWT_SECRET`, and `CORS_ORIGINS=https://<your-vercel-app>.vercel.app`.
3. Deploy `frontend` on Vercel (`frontend/vercel.json`) setting `VITE_API_BASE_URL=https://<your-render-backend>.onrender.com`.
