# EduTrack – Learning Management System

A MERN stack web application where admins, teachers and students manage courses, enrollments, assignments and evaluations in one place.

## Problem Statement
Educational institutions often share materials on messaging apps, collect assignments by email and track marks manually. EduTrack brings these activities into one role-based platform.

## Features
**Admin:** dashboard statistics, popular-courses chart, search users, change user roles
**Teacher:** create and delete courses, create assignments with deadlines, view and download submissions, give marks and feedback
**Student:** register, browse and search courses, enroll and cancel, view assignments, upload submissions, view marks and feedback

## Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React (Vite), Tailwind CSS, React Router, Axios, Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Auth | JWT, bcryptjs |
| Uploads | Multer |
| Tools | Postman, Git, GitHub, Code0 |

## Architecture
React (port 5173) → Axios → Express REST API (port 5000) → Mongoose → MongoDB Atlas

```
backend/  config, models, controllers, routes, middleware, uploads
frontend/ src/components, context, pages, services
```

## Database Design
Collections: users, courses, enrollments, assignments, submissions.
Relationships use ObjectId references: course→teacher, enrollment→student+course, assignment→course, submission→assignment+student.
Unique indexes: user email, course code, (student, course) enrollment, (assignment, student) submission.

## API Documentation
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | /api/auth/register | Public | Register student |
| POST | /api/auth/login | Public | Login |
| GET | /api/auth/me | Logged in | Current user |
| GET | /api/courses | Logged in | List (search, filter, pagination) |
| POST | /api/courses | Teacher, Admin | Create course |
| PUT / DELETE | /api/courses/:id | Owner, Admin | Update or delete |
| POST | /api/enrollments | Student | Enroll |
| GET | /api/enrollments/my | Student | My enrollments |
| DELETE | /api/enrollments/:id | Student | Cancel |
| GET | /api/assignments | Logged in | List assignments |
| POST | /api/assignments | Teacher, Admin | Create assignment |
| POST | /api/submissions | Student | Submit file |
| PUT | /api/submissions/:id/evaluate | Teacher, Admin | Marks and feedback |
| GET | /api/stats | Admin | Dashboard statistics |
| GET / PUT | /api/users, /api/users/:id/role | Admin | Manage users |

## Installation
Requirements: Node.js 20+, a MongoDB Atlas database, Git.

```bash
git clone https://github.com/sadhanagali/edutrack-learning-management-system.git
cd edutrack-learning-management-system
cd backend && npm install
cd ../frontend && npm install
```

## Environment Configuration
Copy `backend/.env.example` to `backend/.env` and `frontend/.env.example` to `frontend/.env`, then fill in your values.

## How to Run
Terminal 1: `cd backend` then `npm run dev` (http://localhost:5000)
Terminal 2: `cd frontend` then `npm run dev` (http://localhost:5173)

Public registration creates students. To create the first admin, change a user's `role` to `admin` in MongoDB Atlas; the admin can then promote others from the dashboard.

## Screenshots
![Login](screenshots/01-login.png)
(add the rest)

## Testing
Tested manually with Postman and the browser.
| Test | Expected | Result |
|---|---|---|
| Register with valid data | 201 | Pass |
| Register with existing email | 400 | Pass |
| Login with wrong password | 401 | Pass |
| Protected route without token | 401 | Pass |
| Student creates a course | 403 | Pass |
| Teacher creates a course | 201 | Pass |
| Duplicate course code | 400 | Pass |
| Student enrolls twice | 400 | Pass |
| Upload invalid file type | 400 | Pass |
| Marks above total marks | 400 | Pass |
| Teacher evaluates submission | 200 | Pass |
(Change "Pass" to what you actually saw.)

## Known Limitations
- Files stored on local disk (not cloud storage)
- No automated test suite; testing was manual
- Attendance, results and notifications modules are not implemented
- No email notifications or password reset

## Code0 AI Development Experience
Summary of the five tasks. Full notes: [CODE0_NOTES.md](CODE0_NOTES.md)
1. JWT middleware review: ...
2. Enrollment schema duplicate check: ...
3. Course search and pagination review: ...
4. Submission validation review: ...
5. Debugging: ...

## Future Enhancements
Attendance, results, notifications, cloud file storage, automated tests, password reset.
