# Captain Routes Documentation

## Register Captain

### Endpoint
`POST /captain/register`

### Description
Registers a new captain (driver) with vehicle details. Validates input, checks for existing captain, hashes password, creates a new captain, and returns an authentication token with captain data.

### Request Body
The request body must be a JSON object with the following structure:

```
{
  "fullname": {
    "firstname": "string (min 3 chars, required)",
    "lastname": "string (min 3 chars, optional)"
  },
  "email": "string (valid email, required)",
  "password": "string (min 6 chars, required)",
  "vehicle": {
    "color": "string (min 3 chars, required)",
    "plate": "string (min 3 chars, required)",
    "capacity": "integer (min 1, required)",
    "vehicleType": "string (one of: car, bike, auto, mini-bus, required)"
  }
}
```

### Responses

#### 201 Created
- **Description:** Captain registered successfully.
- **Body:**
  `{ "token": "<jwt_token>", "captain": { ...captainData } }`

#### 400 Bad Request
- **Description:** Validation failed or captain already exists.
- **Body (validation error):**
  `{ "errors": [ { "msg": "Invalid Email", "param": "email" }, ... ] }`
- **Body (already exists):**
  `{ "message": "Captain already exists" }`

## Get Captain Route (Test)

### Endpoint
`GET /captain/`

### Description
Test route to verify captain routes are working. Returns a simple message.

### Response
- **200 OK:** `{ "message": "Captain route is working" }`

## Notes
- All required fields must be present in the request body for registration.
- Password is securely hashed before storage.
- A JWT token is returned upon successful registration.
- Only the vehicle types: car, bike, auto, mini-bus are allowed.
