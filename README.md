# Blogging API

## Overview
The Blogging API is a RESTful API that allows users to create, read, update, and delete blog articles. It supports user authentication and provides endpoints for both logged-in and non-logged-in users to access published blogs.

## Features
- User authentication with JWT
- Blog management with draft and published states
- Pagination and filtering for blog listings
- Search functionality by author, title, and tags
- Reading time calculation for blogs

## Technologies Used
- Node.js
- Express.js
- MongoDB
- TypeScript
- JWT for authentication

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/blogging-api.git
   ```

2. Navigate to the project directory:
   ```
   cd blogging-api
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Set up your environment variables. Create a `.env` file in the root directory and add the following:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```

5. Start the application:
   ```
   npm start
   ```

## API Endpoints

### Authentication
- **POST /api/auth/signup**: Register a new user
- **POST /api/auth/login**: Log in an existing user

### Blogs
- **GET /api/blogs**: Get a list of published blogs (paginated)
- **GET /api/blogs/:id**: Get a single published blog by ID
- **POST /api/blogs**: Create a new blog (draft state)
- **PUT /api/blogs/:id/publish**: Update blog state to published
- **PUT /api/blogs/:id**: Edit a blog (draft or published)
- **DELETE /api/blogs/:id**: Delete a blog (draft or published)
- **GET /api/users/:userId/blogs**: Get a list of blogs created by a specific user

### User
- **GET /api/users/:id**: Get user information
- **PUT /api/users/:id**: Update user details

## Testing
To run the tests, use the following command:
```
npm test
```

## License
This project is licensed under the MIT License. See the LICENSE file for details.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.