# School ERP — API Reference

This document maps the frontend API usage to backend endpoints, expected request/response shapes, roles, validation notes, file upload behavior, and deployment guidance (cookies/CORS). Use this as the single source of truth before implementing backend handlers and tests.

---

## Conventions
- Base path (dev): requests originate from frontend to `/api/*` (Vite proxy forwards to backend:5000).
- Authentication: cookie-based httpOnly `accessToken` (short) and `refreshToken` (long). Frontend sends `credentials: 'include'` or uses axios `withCredentials=true`.
- Success responses: use HTTP 200 for GET, 201 for created resources. Response body should be JSON and follow the shape shown per endpoint.
- Error responses: use JSON: `{ "success": false, "error": { "message": "Human readable", "code": "ERR_CODE" } }` and appropriate HTTP status codes (400, 401, 403, 404, 500).
- Roles: `ADMIN`, `TEACHER`, `STUDENT`, `PARENT`, `SUPER-ADMIN`. Enforce server-side.

---

## Auth

### POST /api/auth/login
- Body: JSON
```json
{ "identifier": "user@example.com or phone or id", "password": "cleartext" }
```
- Response 200 (success)
```json
{ "user": { "_id": "...", "identifier": "...", "role": "ADMIN", "name": "..." } }
```
- Side effects: sets `accessToken` and `refreshToken` cookies (httpOnly). Cookies must be set with `SameSite=None` and `Secure=true` in production.
- Errors: 400/401 with error object.

### POST /api/auth/register
- Body: JSON
```json
{ "identifier": "ID or phone", "password": "...", "role": "student|parent|teacher|staff", "name": "Optional" }
```
- Response 201
```json
{ "user": { "_id": "...", "identifier": "...", "role": "student" } }
```
- Notes: Used by admin flows to create accounts for other users. Return the created user id to chain profile creation.

### GET /api/auth/me
- Cookies required
- Response 200
```json
{ "user": { "_id": "...", "role": "ADMIN", "name": "...", "identifier": "..." } }
```
- If unauthenticated: 401 with error object.

### POST /api/auth/refresh
- Body: none (uses `refreshToken` cookie)
- Response 200: renews `accessToken` cookie

### POST /api/auth/logout
- Clears cookies (set expired) and returns 200

---

## Students & Admissions

### POST /api/students
- Purpose: Create student profile after optional account creation.
- Content-Type: either `application/json` (no files) or `multipart/form-data` (if client uploads files).
- JSON body example:
```json
{
  "user": "<userId>",
  "studentId": "STU20260001",
  "name": "John Doe",
  "admissionNumber": "ADM001",
  "class": "9",
  "section": "A",
  "phone": "9876543210",
  "gender": "male",
  "address": "...",
  "parentName": "Jane Doe",
  "parentPhone": "9876543211"
}
```
- Multipart example: fields above + `documents[]` files.
- Response 201
```json
{ "student": { "_id": "...", "studentId": "STU...", "documents": [ {"filename":"id.pdf","url":"/uploads/students/..."} ] } }
```
- Role: `ADMIN`
- Validation: required `name`, `studentId` or `admissionNumber`, `class`, `section`.
- Files: sanitize and limit size; save metadata (filename, path, mime, uploadedBy, uploadedAt).

### GET /api/students/class/:class/section/:section
- Response 200: array
```json
[ { "_id": "...", "studentId": "STU...", "name": "...", "rollNumber": 12, "dueAmount": 1200, "feeStatus": "Pending" } ]
```
- Role: `ADMIN`, `TEACHER`

### GET /api/students
- Optional query: `?q=`, `?page=`, `?limit=`
- Response 200: paginated list.

---

## Fees

### GET /api/fees/my-fees
- Role: `STUDENT`
- Response 200: array of fee items
```json
[ { "_id":"...","title":"Tuition Oct","dueDate":"2026-03-01","amount":1200,"status":"paid|pending|overdue","paymentDate":null } ]
```

### GET /api/fees/class/:class/section/:section
- Role: `ADMIN`
- Response 200: array per student
```json
[ { "studentId":"STU...","name":"...","dueAmount":1200,"feeStatus":"Pending" } ]
```

---

## Attendance

### GET /api/attendance/class/:class/section/:section
- Role: `ADMIN`/`TEACHER`
- Response 200
```json
[ { "id":"...","name":"...","roll":12,"parent":"...","contact_No":"...","lecturesAttended":40,"totalLectures":48,"attendancePercentage":83.3 } ]
```

### GET /api/attendance/student/:studentId
- Role: `ADMIN`/`TEACHER`
- Response 200: details for charting
```json
[ { "date":"2026-02-01","present":true }, ... ]
```

### GET /api/attendance/my-attendance?startDate=&endDate=
- Role: `STUDENT`
- Response 200: array filtered by date range

---

## Academics & Timetable

### GET /api/classes
- Response 200: `[ { "_id","name","section","classTeacher" } ]`

### POST /api/classes
- Body: `{ name, section }` Role: `ADMIN` Response 201 created

### PUT /api/classes/:id/teacher
- Body: `{ teacherId }` Role: `ADMIN` Response 200 updated class

### GET /api/teachers
- Response 200: list of teachers

### GET /api/timetable/class/:classId
- Response 200: list of day entries
```json
[ { "day":"Monday","periods":[{"periodNumber":1,"subject":"Math","teacher":"<id>"}] } ]
```

### POST /api/timetable
- Body: `{ classId, timetableData }` Role: `ADMIN` Response 201

### GET /api/timetable/student
- Role: `STUDENT` Response 200 student's timetable

---

## Examination

### GET /api/subjects/class/:class
- Response 200: subject list

### GET /api/exams/class/:class/section/:section
- Response 200: exam schedule array

### POST /api/exams/add
- Body: `{ class, section, subject, date, startTime, endTime }` Role: `ADMIN` Response 201

### DELETE /api/exams/:id
- Role: `ADMIN` Response 200

---

## Dashboard

### GET /api/dashboard/stats
- Role: `ADMIN` Response 200: aggregated stats

### GET /api/dashboard/student
- Role: `STUDENT` Response 200: student-specific metrics

---

## Library

### GET /api/library/books?search=
- Response 200: book list

### GET /api/library/my-books
- Role: `STUDENT` Response 200: transactions mapped to book objects

### POST /api/library/request
- Body: `{ bookId }` Role: `STUDENT` Response 201 (request or transaction)

### GET /api/library/transactions
- Role: `ADMIN` Response 200: list of transactions

### PUT /api/library/transactions/:id
- Body: `{ status }` Role: `ADMIN` Response 200

---

## Hostel

### GET /api/hostel/my-hostel
- Role: `STUDENT` Response 200: hostel info

### GET /api/hostel/complaints
- Role: `STUDENT|ADMIN` Response: list

### POST /api/hostel/complaints
- Body: `{ type, description }` Role: `STUDENT` Response 201

---

## Transport

### GET /api/transport/my-transport
- Role: `STUDENT` Response 200: transport details

### CRUD on /api/transport for admin

---

## Inventory

- POST /api/inventory/add
- GET /api/inventory/all
- PUT /api/inventory/update/:id
- DELETE /api/inventory/delete/:id
- Role: `ADMIN` — basic CRUD responses

---

## Notices

- GET /api/notices — public
- POST /api/notices — admin
- DELETE /api/notices/:id — admin

---

## Homework & Marks

- GET /api/homework/student — role student
- POST /api/homework/:id/complete — student
- GET /api/marks/student — student

---

## File Uploads & Storage
- Dev: use `multer` with local disk storage under `/uploads/<resource>/`. Serve statically with express `app.use('/uploads', express.static(path.join(__dirname,'uploads')))`.
- Prod: configure S3 (or compatible) adapter; upload files to S3 and store returned `url` in DB.
- Security: sanitize filenames, restrict allowed mime types, set per-file and total size limits.
- Response for uploaded files: include metadata
```json
{ "filename":"id.pdf", "url":"https://.../id.pdf", "mime":"application/pdf", "size":12345 }
```

---

## Validation & Error Handling
- Use `Joi` or `express-validator` to validate all request bodies and query params.
- On validation error return 400 with error object: `{ "success": false, "error": { "message": "Validation failed: <field> is required", "code": "VALIDATION_ERROR" } }`.
- On auth errors return 401; insufficient role -> 403.

---

## Testing & CI
- Add Jest + Supertest integration tests for:
  - Auth flows (login/register/refresh/logout)
  - Admissions: POST `/api/students` (with and without files), GET students by class/section
  - Fees: GET class fees
  - Attendance endpoints
  - Timetable endpoints
- CI: GitHub Actions workflow should run `npm test` for backend and `npm run build` for frontend, fail on lint/errors.

---

## Deployment Notes (Cookies & CORS)
- Cookies must be `httpOnly`.
- In production (HTTPS): set `Secure=true` and `SameSite=None` on cookies; set cookie `domain` carefully (e.g., `.example.com`).
- If frontend and backend are on different origins in prod, ensure `Access-Control-Allow-Credentials: true` and appropriate `Access-Control-Allow-Origin` (do NOT use `*` when credentials are required).

---

## Next Steps
1. Review this doc and confirm shapes for any endpoints you care about.
2. I can open a branch and implement backend handlers in priority order (Admissions, Students listing, Fees, Attendance, Timetable, Exams, Library, Hostels, Transport).
3. After implementation, we'll add integration tests and seed data then run E2E verification.

---

If you want, I can also generate a ready-to-paste GitHub Issue or PR template from this doc.