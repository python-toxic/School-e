# School ERP Backend (scaffold)

Stack: Node.js + Express + MongoDB

Quick start:

1. Copy `.env.example` to `.env` and update values.
2. Install dependencies: `npm install`
3. Run dev server: `npm run dev`
4. Or with Docker: `docker compose up --build`

APIs:
- POST `/api/auth/register` — register user
- POST `/api/auth/login` — login
- POST `/api/auth/refresh` — refresh access token
- POST `/api/auth/logout` — revoke refresh token
- GET `/api/auth/me` — get current user (protected)

Notes:
- Refresh tokens are now stored as an httpOnly cookie named `refreshToken`. Frontend must send requests with credentials (fetch/axios `credentials: 'include'`) so the cookie is sent.
- To seed users run: `npm run seed` (creates `admin@school.com` with password `schoolpass123`).

Student Admission API
---------------------

Base URL: `http://localhost:5000` (server default port)

Authentication:
- All student endpoints require a valid Bearer access token in the `Authorization` header.
- Only users with role `admin` or `super-admin` are allowed to create/list/update/delete students.

Endpoints (frontend-compatible)

- POST `/api/students`
	- Purpose: Create a student record (accepts frontend payload shape).
	- Auth: `Authorization: Bearer <token>` (admin)
	- Content-Type: `application/json`
	- Example body (minimal):
		```json
		{
			"studentId": "STU20260001",
			"studentName": "Alice Kumar",
			"class": "9",
			"section": "A",
			"parentName": "Ramesh Kumar",
			"parentPhone": "9876543210",
			"address": "..."
		}
		```
	- Response: `201` + created student object.

- GET `/api/students/class/:class/section/:section`
	- Purpose: List students for a class+section (used by frontend Admin list).
	- Auth: `Authorization: Bearer <token>` (admin)
	- Response: `200` + JSON array of students.

Admission (rich) endpoints with uploads

- POST `/api/admissions`
	- Purpose: Create student with richer schema and optional file uploads (documents/photos).
	- Auth: `Authorization: Bearer <token>` (admin)
	- Content-Type: `multipart/form-data`
	- File field name: `documents` (supports multiple, max 10)
	- Files are stored under `uploads/students` and served statically at `/uploads`.

- GET `/api/admissions`
	- Purpose: List students (supports query filters `class` and `status`).

- GET `/api/admissions/:id`
	- Purpose: Get student by id.

- PUT `/api/admissions/:id`
	- Purpose: Update student; accepts `multipart/form-data` to append files.

- DELETE `/api/admissions/:id`
	- Purpose: Delete student and remove uploaded files from disk.

Notes & examples
- The frontend currently posts to `http://localhost:5000/api/students` and lists via `/api/students/class/:class/section/:section` — these routes are supported for compatibility.
- Example curl (create student with JSON):

```bash
curl -X POST http://localhost:5000/api/students \
	-H "Authorization: Bearer $TOKEN" \
	-H "Content-Type: application/json" \
	-d '{"studentId":"STU20260001","studentName":"Alice Kumar","class":"9","section":"A","parentPhone":"9876543210"}'
```

- Example curl (create with file uploads):

```bash
curl -X POST http://localhost:5000/api/admissions \
	-H "Authorization: Bearer $TOKEN" \
	-F "studentName=Alice Kumar" \
	-F "class=9" \
	-F "section=A" \
	-F "documents=@/path/to/photo.jpg" \
	-F "documents=@/path/to/birthcert.pdf"
```

Security
- Refresh tokens are httpOnly cookies; client must use `fetch(..., { credentials: 'include' })` for refresh endpoints.
- Access tokens are expected in `Authorization` header for protected API calls.

