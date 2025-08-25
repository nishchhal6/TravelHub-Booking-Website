# TravelHub Backend API

A comprehensive backend system for the TravelHub travel booking platform.

## Features

- **User Authentication**: JWT-based authentication with registration, login, and profile management
- **Travel Search**: Advanced search functionality for flights, trains, and buses
- **Booking System**: Complete booking workflow with seat selection and passenger management
- **Payment Integration**: Razorpay payment gateway integration
- **Email Notifications**: Automated booking confirmations and cancellation emails
- **Data Models**: Comprehensive MongoDB schemas for users, travels, and bookings

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Razorpay** - Payment processing
- **Nodemailer** - Email service
- **bcryptjs** - Password hashing

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update environment variables in `.env`:
   - MongoDB connection string
   - JWT secret key
   - Email configuration
   - Razorpay credentials

5. Start the server:
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Travel Search
- `GET /api/travel/search` - Search travels
- `GET /api/travel/:id` - Get travel by ID
- `GET /api/travel/popular/routes` - Get popular routes

### Booking Management
- `POST /api/booking/create` - Create new booking
- `GET /api/booking/my-bookings` - Get user bookings
- `GET /api/booking/:bookingId` - Get booking details
- `PUT /api/booking/:bookingId/cancel` - Cancel booking

### Payment Processing
- `POST /api/payment/create-order` - Create payment order
- `POST /api/payment/verify` - Verify payment
- `GET /api/payment/status/:bookingId` - Get payment status

### User Management
- `PUT /api/user/profile` - Update user profile
- `PUT /api/user/change-password` - Change password
- `DELETE /api/user/account` - Delete account

## Database Schema

### User Model
- Personal information (name, email, phone)
- Authentication (password, JWT tokens)
- Preferences and settings
- Booking history

### Travel Model
- Travel details (type, company, route)
- Pricing for different classes
- Seat availability
- Ratings and reviews

### Booking Model
- User and travel references
- Passenger details
- Payment information
- Booking status and history

## Security Features

- **Helmet.js** - Security headers
- **Rate Limiting** - API rate limiting
- **Input Validation** - Request validation
- **Password Hashing** - bcrypt password hashing
- **JWT Authentication** - Secure token-based auth

## Email Templates

- Booking confirmation emails
- Cancellation notifications
- Payment receipts
- Account verification

## Payment Integration

- Razorpay payment gateway
- Secure payment processing
- Refund management
- Transaction tracking

## Error Handling

- Comprehensive error handling
- Validation error responses
- Logging and monitoring
- User-friendly error messages

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test
```

## Environment Variables

Required environment variables:
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `RAZORPAY_KEY_ID` - Razorpay key ID
- `RAZORPAY_KEY_SECRET` - Razorpay secret key
- `EMAIL_HOST` - SMTP host
- `EMAIL_USER` - SMTP username
- `EMAIL_PASS` - SMTP password

## API Documentation

The API follows RESTful conventions with JSON responses. All endpoints return a consistent response format:

```json
{
  "success": true/false,
  "message": "Response message",
  "data": {...}
}
```

## Support

For support and questions, contact the development team or create an issue in the repository.