# User Registration and Login Endpoint Documentation

## User Registration

### Endpoint

`POST /user/register`

### Description

Registers a new user in the system. This endpoint validates the input, checks for existing users, hashes the password, creates a new user, and returns an authentication token along with the user data.

### Request Body

The request body must be a JSON object with the following structure:

```
{
  "fullname": {
    "firstname": "string (min 3 chars, required)",
    "lastname": "string (min 3 chars, optional)"
  },
  "email": "string (valid email, required)",
  "password": "string (min 6 chars, required)"
}
```

#### Example

```
{
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"
  },
  "email": "john.doe@example.com",
  "password": "secret123"
}
```

### Responses

#### 201 Created
- **Description:** User registered successfully or user already exists.
- **Body (on new registration):**
  ```json
  {
    "token": "<jwt_token>",
    "user": {
      "_id": "<user_id>",
      "fullname": { "firstname": "John", "lastname": "Doe" },
      "email": "john.doe@example.com"
    }
  }
  ```
- **Body (if user already exists):**
  ```json
  {
    "existingUser": {
      "_id": "<user_id>",
      "fullname": { "firstname": "John", "lastname": "Doe" },
      "email": "john.doe@example.com"
    }
  }
  ```

#### 400 Bad Request
- **Description:** Validation failed.
- **Body:**
  ```json
  {
    "errors": [
      { "msg": "Invalid Email", "param": "email", ... },
      { "msg": "Fist name should be minimum 3 letters", "param": "fullname.firstname", ... },
      { "msg": "password must be length of 6", "param": "password", ... }
    ]
  }
  ```

## User Login

### Endpoint

`POST /user/login`

### Description

Authenticates a user with email and password. Returns a JWT token and user data if credentials are valid.

### Request Body

The request body must be a JSON object with the following structure:

```
{
  "email": "string (valid email, required)",
  "password": "string (min 6 chars, required)"
}
```

#### Example

```
{
  "email": "john.doe@example.com",
  "password": "secret123"
}
```

### Responses

#### 200 OK
- **Description:** Login successful.
- **Body:**
  ```json
  {
    "token": "<jwt_token>",
    "user": {
      "_id": "<user_id>",
      "fullname": { "firstname": "John", "lastname": "Doe" },
      "email": "john.doe@example.com"
    }
  }
  ```

#### 400 Bad Request
- **Description:** Validation failed.
- **Body:**
  ```json
  {
    "errors": [
      { "msg": "Invalid Email", "param": "email" },
      { "msg": "password must be length of 6", "param": "password" }
    ]
  }
  ```

#### 401 Unauthorized
- **Description:** Invalid email or password.
- **Body:**
  ```json
  {
    "message": "Invalid email or password"
  }
  ```

## User Profile Endpoint Documentation

### Endpoint

`GET /user/profile`

### Description

Returns the authenticated user's profile information. Requires authentication via JWT token (sent as a cookie or Authorization header).

### Request Headers
- `Authorization: Bearer <jwt_token>` (if not using cookies)

### Responses

#### 200 OK
- **Description:** Returns the user's profile data.
- **Body:**
  ```json
  {
    "_id": "<user_id>",
    "fullname": { "firstname": "John", "lastname": "Doe" },
    "email": "john.doe@example.com"
  }
  ```

#### 401 Unauthorized
- **Description:** User is not authenticated or token is invalid/expired.
- **Body:**
  ```json
  {
    "message": "Authentication required"
  }
  ```

## User Logout Endpoint Documentation

### Endpoint

`GET /user/logout`

### Description

Logs out the authenticated user by clearing the authentication cookie and blacklisting the JWT token. Requires authentication.

### Request Headers
- `Authorization: Bearer <jwt_token>` (if not using cookies)

### Responses

#### 200 OK
- **Description:** Logout successful.
- **Body:**
  ```json
  {
    "message": "Logout successful"
  }
  ```

#### 401 Unauthorized
- **Description:** User is not authenticated or token is invalid/expired.
- **Body:**
  ```json
  {
    "message": "Authentication required"
  }
  ```

## Notes
- All fields marked as required must be present in the request body for registration.
- The password is securely hashed before storage during registration.
- A JWT token is returned upon successful registration or login.
- Returns 401 if credentials are invalid during login.
- Requires a valid JWT token (cookie or Authorization header) for profile and logout endpoints.
- The token is blacklisted after logout to prevent reuse.
