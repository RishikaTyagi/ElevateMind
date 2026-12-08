# ElevateMind Backend API Documentation

This is the backend API for the ElevateMind application, a mental health and wellness platform. This documentation will help you understand how to use the API endpoints.

## API Base URL

The API is deployed and accessible at:
```
https://elevatemind-5j44.onrender.com
```

All endpoints should be prefixed with this base URL. For example:
```
https://elevatemind-5j44.onrender.com/api/auth/register
```

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory with the following variables:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=3000
```

3. Start the server:
```bash
npm start
```

## API Endpoints

### Authentication

#### Register a New User
```http
POST https://elevatemind-5j44.onrender.com/api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "yourpassword",
  "username": "username",
  "anonymousName": "anonymous"
}
```

Response (201 Created):
```json
{
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "username": "username",
    "anonymousName": "anonymous"
  },
  "token": "jwt_token"
}
```

#### Login
```http
POST https://elevatemind-5j44.onrender.com/api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "yourpassword"
}
```

Response (200 OK):
```json
{
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "username": "username",
    "anonymousName": "anonymous"
  },
  "token": "jwt_token"
}
```

### User Profile

#### Get User Profile
```http
GET https://elevatemind-5j44.onrender.com/api/auth/profile
Authorization: Bearer <jwt_token>
```

Response (200 OK):
```json
{
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "username": "username",
    "anonymousName": "anonymous",
    "userData": {}
  }
}
```

#### Update User Data
```http
PATCH https://elevatemind-5j44.onrender.com/api/auth/userdata
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "username": "newusername",
  "anonymousName": "newanonymous",
  "userData": {
    // Any additional user data
  }
}
```

Response (200 OK):
```json
{
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "username": "newusername",
    "anonymousName": "newanonymous",
    "userData": {
      // Updated user data
    }
  }
}
```

## Error Responses

The API uses standard HTTP status codes and returns error messages in the following format:

```json
{
  "error": "Error message description"
}
```

Common error codes:
- 400: Bad Request (Invalid input data)
- 401: Unauthorized (Invalid or missing token)
- 404: Not Found
- 500: Internal Server Error

## Authentication

All protected routes require a JWT token in the Authorization header:
```http
Authorization: Bearer <jwt_token>
```

The token is obtained during login or registration and is valid for 7 days.

## Data Models

### User
```javascript
{
  username: String,      // Required, unique
  anonymousName: String, // Required
  email: String,        // Required, unique
  password: String,     // Required, min length 6
  userData: Object,     // Optional, for additional user data
  createdAt: Date      // Automatically set
}
```

## Security Notes

1. Passwords are automatically hashed before storage
2. JWT tokens expire after 7 days
3. All sensitive routes require authentication
4. Input validation is performed on all endpoints
5. The API is served over HTTPS for secure communication

## Rate Limiting

The API implements rate limiting to prevent abuse. Please contact the administrator if you need higher limits.

## Deployment

The API is deployed on Render.com and automatically redeploys when changes are pushed to the main branch. The deployment includes:
- Automatic HTTPS/SSL
- Global CDN
- Automatic scaling
- Continuous deployment

## Support

For any questions or issues, please contact:
- Email: support@elevatemind.com
- GitHub Issues: [Create an issue](https://github.com/your-repo/issues)

## License

This project is licensed under the MIT License - see the LICENSE file for details. 
