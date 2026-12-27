# Contact Inquiry API Contract

Contract for the future **FastAPI + PostgreSQL** backend (`POST /api/v1/inquiries`).

## 1. Endpoint

- **Method**: `POST`
- **Path**: `/api/v1/inquiries`
- **Base URL**: Configured via `VITE_API_BASE_URL` (frontend)
- **Feature Flag**: `VITE_CONTACT_API_ENABLED=true` required for live submissions

## 2. Request Payload (`application/json`)

```json
{
  "full_name": "Muhammad Ali",
  "email": "ali@company.com",
  "phone": "+92 300 0000000",
  "company": "Acme Corp",
  "service_slug": "custom-software-development",
  "message": "We need a custom web platform for our operations team."
}
```

### Field Constraints
| Field | Type | Required | Constraints |
| --- | --- | --- | --- |
| `full_name` | `string` | Yes | Trimmed, 2-120 chars, Unicode supported |
| `email` | `string` | Yes | Valid email format, max 254 chars |
| `phone` | `string \| null` | No | Optional, max 40 chars |
| `company` | `string \| null` | No | Optional, max 120 chars |
| `service_slug` | `string \| null` | No | Optional, must match a valid service slug or `null` |
| `message` | `string` | Yes | Trimmed, 20-3000 chars |

## 3. Expected Responses

- **200 OK / 201 Created** (`Content-Type: application/json`):
  ```json
  {
    "message": "Thank you. Your inquiry has been received.",
    "reference": "INQ-2026-0001"
  }
  ```
  Client-side strict validation rules:
  - Only `200` and `201` are accepted (`204 No Content` is rejected).
  - `Content-Type` must include `application/json`.
  - Body must parse as a non-null, non-array JSON object.
  - Explicit failure markers (`ok: false`, `success: false`, or string `error`) are rejected.
  - Both `message` and `reference` must be non-empty strings.
- **400 Bad Request**: Malformed request.
- **422 Unprocessable Entity (FastAPI Validation Error)**:
  ```json
  {
    "detail": [
      {
        "loc": ["body", "email"],
        "msg": "value is not a valid email address",
        "type": "value_error"
      }
    ]
  }
  ```
- **429 Too Many Requests**: Rate limit exceeded.
- **500 Internal Server Error**: Unexpected server failure (frontend displays a safe generic message).

## 4. Future Backend Responsibilities (Phase 9)
- Server-side Pydantic validation matching the constraints above.
- IP/session rate limiting and spam protection.
- PostgreSQL persistence via SQLAlchemy.
- Email notification dispatch to verified company inbox.
