# UrbanCRM – Backend

UrbanCRM is a modular Customer Relationship Management (CRM) backend developed as a demonstration prototype for managing business relationships, customer interactions, sales opportunities, grants, and partner referrals.

The system provides role-based access control, company-level data isolation, client and partner portals, notification management, and AI-assisted business summaries.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [User Roles](#user-roles)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Authentication](#authentication)
- [Search, Filtering and Pagination](#search-filtering-and-pagination)
- [Notifications](#notifications)
- [Security](#security)
- [Testing](#testing)
- [Project Limitations](#project-limitations)

## Features

### Core CRM
- Business management (CRUD).
- Contact management (CRUD).
- Activity and task management.
- Communication history (calls, emails, meetings, SMS and other interactions).
- Sales pipeline and opportunity management.
- Dashboard statistics.

### Grants Management
- Create, retrieve, update and delete grant records.
- Track grant deadlines and statuses.
- Scheduled deadline notifications.

### Client and Partner Management
- Create client and partner accounts.
- Link users to authorized businesses.
- Client portal for accessing associated businesses.
- Partner portal for accessing associated businesses.
- Partner referral submission and tracking.
- Unique referral codes for partners.

### Additional Features
- JWT-based authentication.
- Role-based authorization.
- Company-level data isolation.
- Search, filtering and pagination.
- Input validation.
- Personal notifications.
- AI-assisted business summaries using Google Gemini.
- Global API error handling.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js 5 | REST API framework |
| PostgreSQL | Relational database |
| Sequelize 6 | ORM |
| Sequelize CLI | Database migrations and seeders |
| JSON Web Tokens | Authentication |
| bcrypt | Password hashing |
| Google GenAI | AI integration |
| node-cron | Scheduled tasks |
| dotenv | Environment configuration |
| CORS | Cross-origin resource sharing |

## Project Structure

```text
UrbanCRM-Backend/
├── config/
│   └── config.js
├── migrations/
├── models/
├── scripts/
├── seeders/
├── src/
│   ├── controllers/
│   ├── middlewares/
│   ├── routes/
│   ├── services/
│   ├── validators/
│   ├── app.js
│   └── server.js
├── .env
├── .gitignore
├── .sequelizerc
├── package.json
└── README.md
```

## User Roles

The system supports five user roles:

| Role | Description |
|---|---|
| SUPER_ADMIN | Full system access |
| ADMIN | Company administrator |
| EMPLOYEE | Access to internal CRM functionality |
| CLIENT | Access to the client portal |
| PARTNER | Access to the partner portal and referrals |

Access to API resources is restricted according to the authenticated user's role.

### Multi-Tenant Company Workspaces

`Company` represents an organization using UrbanCRM. `Business` represents a prospect or customer record managed inside that organization's CRM. Each company has its own ADMIN and employees, and tenant data is isolated by `company_id`.

SUPER_ADMIN can list and create company workspaces and select an active company in the frontend. Tenant API requests from SUPER_ADMIN include the selected `x-company-id` header. The backend validates that company and applies it to tenant-scoped operations. ADMIN, EMPLOYEE, CLIENT and PARTNER requests use the company assigned to their account; a client or partner can only access records linked to their account.

## Getting Started

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Vlorethaqi/UrbanCRM-Backend.git
cd UrbanCRM-Backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory.

See the Environment Variables section for the required configuration.

### 4. Create the PostgreSQL database

Create a PostgreSQL database for the application.

The database name must match the `DB_NAME` value configured in `.env`.

### 5. Run database migrations

```bash
npx sequelize-cli db:migrate
```

This creates the database tables and relationships defined by the migration files.

### 6. Insert default roles

```bash
npx sequelize-cli db:seed:all
```

This inserts the five default roles:

- SUPER_ADMIN
- ADMIN
- EMPLOYEE
- CLIENT
- PARTNER

**Note:** Migrations and seeders are executed separately.

## Environment Variables

The application uses environment variables for database configuration, authentication, server settings and AI integration.

Configure the following variables in `.env`:

| Variable | Description |
|---|---|
| DB_USER | PostgreSQL username |
| DB_PASSWORD | PostgreSQL password |
| DB_NAME | Database name |
| DB_HOST | Database host |
| DB_PORT | Database port |
| DB_DIALECT | Database dialect (`postgres`) |
| PORT | Backend server port |
| JWT_SECRET | Secret used to sign and verify JWTs |
| JWT_EXPIRES_IN | JWT expiration duration |
| GEMINI_API_KEY | Google Gemini API key |

Never commit `.env` or expose sensitive credentials in the repository.

## Running the Application

### Development

```bash
npm run dev
```

### Production

```bash
npm start
```

By default, the API runs at:

```text
http://localhost:5000
```

### Health Check

```http
GET /
```

Returns the API status and confirms that the application is running.

## API Documentation

Base URL:

```text
http://localhost:5000
```

All routes below are prefixed with their respective base endpoints.

### Authentication

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/login` | Public |

### Platform Companies

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/companies` | SUPER_ADMIN |
| POST | `/api/companies` | SUPER_ADMIN; creates company and its first ADMIN atomically |
| PUT | `/api/companies/:companyId` | SUPER_ADMIN |

### Businesses

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/businesses` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| GET | `/api/businesses/:id` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| POST | `/api/businesses` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| PUT | `/api/businesses/:id` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| DELETE | `/api/businesses/:id` | SUPER_ADMIN, ADMIN |

### Contacts

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/contacts` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| GET | `/api/contacts/:id` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| POST | `/api/contacts` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| PUT | `/api/contacts/:id` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| DELETE | `/api/contacts/:id` | SUPER_ADMIN, ADMIN |

### Activities and Tasks

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/activities` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| GET | `/api/activities/:id` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| POST | `/api/activities` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| PUT | `/api/activities/:id` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| DELETE | `/api/activities/:id` | SUPER_ADMIN, ADMIN |

### Sales Opportunities

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/opportunities` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| GET | `/api/opportunities/:id` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| POST | `/api/opportunities` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| PUT | `/api/opportunities/:id` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| DELETE | `/api/opportunities/:id` | SUPER_ADMIN, ADMIN |

### Dashboard

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/dashboard/stats` | SUPER_ADMIN, ADMIN, EMPLOYEE |

### AI Integration

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/ai/businesses/:businessId/summary` | SUPER_ADMIN, ADMIN, EMPLOYEE |

### Grants

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/grants` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| GET | `/api/grants/:id` | SUPER_ADMIN, ADMIN, EMPLOYEE |
| POST | `/api/grants` | SUPER_ADMIN, ADMIN |
| PUT | `/api/grants/:id` | SUPER_ADMIN, ADMIN |
| DELETE | `/api/grants/:id` | SUPER_ADMIN, ADMIN |

### Client and Partner Accounts

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/accounts/clients` | SUPER_ADMIN, ADMIN |
| POST | `/api/accounts/partners` | SUPER_ADMIN, ADMIN |

### Client and Partner Portals

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/portal/businesses` | CLIENT |
| GET | `/api/portal/partner/businesses` | PARTNER |

### Partner Referrals

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/referrals` | PARTNER |
| GET | `/api/referrals/my-referrals` | PARTNER |
| GET | `/api/referrals` | SUPER_ADMIN, ADMIN |
| PATCH | `/api/referrals/:id/status` | SUPER_ADMIN, ADMIN |

### Notifications

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/notifications` | Authenticated users |
| PATCH | `/api/notifications/:id/read` | Authenticated users |

Users can retrieve their own notifications and mark them as read.

## Authentication

The API uses JSON Web Tokens (JWT) for authentication.

### Login

Send a POST request to:

```http
POST /api/auth/login
Content-Type: application/json
```

Provide the registered user's email and password in the request body.

After successful authentication, the API returns an access token.

### Protected Routes

Include the access token in the Authorization header:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### HTTP Status Codes

| Status | Description |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Invalid request or validation error |
| 401 | Missing, invalid or expired token |
| 403 | Insufficient permissions |
| 404 | Resource or route not found |
| 409 | Duplicate resource |
| 500 | Internal server error |

## Search, Filtering and Pagination

The API supports search, filtering and pagination for relevant CRM resources.

### Businesses

Available query parameters:

- `search`
- `business_number`
- `status`
- `sector`
- `municipality`
- `page`
- `limit`

Example:

```http
GET /api/businesses?search=Technology&status=ACTIVE&page=1&limit=10
```

### Contacts

Available query parameters:

- `search`
- `business_id`
- `is_primary`
- `page`
- `limit`

Example:

```http
GET /api/contacts?business_id=2&page=1&limit=10
```

### Activities

Available query parameters:

- `search`
- `business_id`
- `contact_id`
- `type`
- `status`
- `page`
- `limit`

Example:

```http
GET /api/activities?business_id=2&type=CALL&status=COMPLETED
```

Pagination responses include:

- totalItems
- totalPages
- currentPage
- pageSize
- hasNextPage
- hasPreviousPage

The maximum page size is 100 records.

## Notifications

The system supports personal notifications for CRM activities and grant deadlines.

Grant deadline reminders are scheduled to run daily at 08:00 using the `Europe/Belgrade` timezone.

The scheduler checks open grants with approaching deadlines and creates notifications for active company users with eligible roles.

The scheduled task runs while the backend server is active.

## Security

The backend implements several security measures:

- Password hashing with bcrypt.
- JWT-based authentication.
- Role-based authorization.
- Company-level data isolation.
- Validation of incoming business, contact, activity, opportunity and grant data.
- Ownership checks for client and partner access.
- Personal notification access restrictions.
- Environment variables for sensitive configuration.
- Centralized API error handling.
- Protection against exposing internal server errors in production.

## Testing

The API has been manually tested using Postman.

Testing has covered:

- Authentication and invalid token handling.
- Role-based access restrictions.
- Business, contact and activity CRUD operations.
- Search, filtering and pagination.
- Sales opportunities.
- Grant management.
- Client and partner account management.
- Client portal access.
- Partner referrals and referral status updates.
- Notifications and marking notifications as read.
- AI business summaries.
- Invalid request data and API error handling.

No automated `npm test` script is currently configured.

## Project Limitations

UrbanCRM is a demonstration prototype and is not presented as a fully production-ready CRM platform.

Current limitations include:

- Communication history is recorded through the CRM API; automatic synchronization with external email, telephone or SMS platforms is not implemented.
- The notification scheduler depends on the backend server being active at its scheduled execution time.
- AI summaries depend on the availability and configuration of the external Gemini API.
- Automated test scripts and a dedicated interactive API documentation interface are not currently configured.
- Frontend integration and further production deployment hardening can be completed in subsequent development stages.

## License

This project is developed as an independent demonstration prototype.
