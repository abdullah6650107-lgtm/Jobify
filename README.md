# JOBIFY

A full-stack, responsive job recruitment marketplace built with HTML, CSS, vanilla JavaScript, Node.js, Express, MongoDB and Mongoose.

## Requirements

- Node.js 18 or newer
- npm
- MongoDB local instance or MongoDB Atlas connection

## Setup

1. Create `backend/.env` from `backend/.env.example`.
2. Set `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
3. Install dependencies and seed the database:

```powershell
cd "C:\Users\123\Documents\Job Portal\backend"
npm install
npm run seed
npm start
```

4. Open `http://localhost:5000`.

`npm run dev` may be used for Node watch mode.

## Seed Accounts

- Demo employer: `careers@northstar.example`
- Demo employer password: `SeedEmployerPass123!`
- Admin: configured by `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `backend/.env`

The public registration endpoint only accepts `seeker` or `employer`. Admin accounts cannot be created through public registration.

## Implemented Features

- Responsive public, authentication, dashboard and 404 pages
- Role-based seeker, employer and admin accounts
- JWT authentication and bcrypt password hashing
- Profile, education, experience, skills and resume data
- Job search, category/type/location/salary filtering and pagination
- Job details, saving jobs and applying for jobs
- Application withdrawal and application status management
- Employer job CRUD and applicant review
- Company profiles, company following and company job listings
- Notifications, including application creation and status updates
- Admin user, company, job, category and report management
- Resume upload validation for PDF, DOC and DOCX files
- Profile image upload validation for JPG, PNG and WEBP files
- Helmet, CORS, authentication limits and centralized error handling

## API Overview

- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/forgot-password`, `GET/PATCH /api/auth/me`, `PATCH /api/auth/change-password`, `POST /api/auth/resume`, `POST /api/auth/avatar`
- Jobs: `GET /api/jobs`, `GET /api/jobs/:id`, `POST /api/jobs`, `PATCH /api/jobs/:id`, `DELETE /api/jobs/:id`, `GET /api/jobs/categories`
- Applications: `GET /api/applications/mine`, `GET /api/applications/saved`, `POST /api/jobs/:id/apply`, `POST /api/jobs/:id/save`, `PATCH /api/applications/:id/status`, `DELETE /api/applications/:id`
- Companies: `GET /api/companies`, `GET /api/companies/:id`, `POST /api/companies`, `PATCH /api/companies/:id`, `POST /api/companies/:id/follow`
- Notifications: `GET /api/notifications`, `PATCH /api/notifications/read-all`, `PATCH /api/notifications/:id/read`, `DELETE /api/notifications/:id`
- Admin: `GET /api/admin/stats`, `GET/PATCH /api/admin/users`, `GET /api/admin/jobs`, `GET/PATCH /api/admin/companies`, `GET/POST /api/admin/categories`, `PATCH/DELETE /api/admin/categories/:id`, `GET /api/admin/reports`
- Reports: `POST /api/reports`, `GET/PATCH /api/reports/:id`

Protected endpoints require `Authorization: Bearer <JWT>`.

## Testing

1. Open `http://localhost:5000`.
2. Register a job seeker and update its profile.
3. Register an employer or log in with the demo employer.
4. Post a job, select applicants and change application status.
5. Log in as the seed admin and test user, company, job, category and report management.
6. Verify mobile navigation at widths below 700px.

Example health check:

```powershell
Invoke-RestMethod http://localhost:5000/api/health
```

## External Configuration

- MongoDB Atlas or a local MongoDB instance
- JWT secret
- SMTP/email provider for real password-reset emails
- Real social profile URLs
- Contact form delivery provider if submitted messages must be emailed or persisted

The password recovery endpoint currently returns a non-disclosing confirmation and does not send email until an email provider is configured.
