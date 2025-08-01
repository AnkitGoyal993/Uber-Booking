# User Registration Endpoint Documentation

## Endpoint

`POST /user/register`

## Description

Registers a new user in the system. This endpoint validates the input, checks for existing users, hashes the password, creates a new user, and returns an authentication token along with the user data.

## Request Body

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

### Example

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

## Responses

### 201 Created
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

### 400 Bad Request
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

## Notes
- All fields marked as required must be present in the request body.
- The password is securely hashed before storage.
- A JWT token is returned upon successful registration.

## Example Responses

### Successful Registration
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "64c8e2f1a2b3c4d5e6f7g8h9",
    "fullname": {
      "firstname": "John",
      "lastname": "Doe"
    },
    "email": "john.doe@example.com"
  }
}
```

### User Already Exists
```json
{
  "existingUser": {
    "_id": "64c8e2f1a2b3c4d5e6f7g8h9",
    "fullname": {
      "firstname": "John",
      "lastname": "Doe"
    },
    "email": "john.doe@example.com"
  }
}
```

### Validation Error
```json
{
  "errors": [
    { "msg": "Invalid Email", "param": "email" },
    { "msg": "Fist name should be minimum 3 letters", "param": "fullname.firstname" },
    { "msg": "password must be length of 6", "param": "password" }
  ]
}
```
