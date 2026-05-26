# Hospital Management System

A full-stack learning project with a **public hospital website** and a **separate admin panel**, both built with Next.js and connected to the same MongoDB database.

## Project Structure

```
hospital-management-system/
├── website/          # Public website (port 3000)
│   ├── src/app/      # Pages: Home, About, Doctors, Services, Contact
│   └── src/app/api/  # Contact form API
├── admin/            # Admin panel (port 3001)
│   ├── src/app/      # Login, Dashboard, Contact management
│   └── src/app/api/  # Auth & contact CRUD APIs
└── README.md
```

## Features

### Website (Public)
- Responsive UI with 5 pages: Home, About, Doctors, Services, Contact
- Contact form with validation (Zod)
- API integration — submissions saved to MongoDB
- Success and error feedback messages

### Admin Panel
- Secure JWT-based login (httpOnly cookie)
- Protected dashboard routes (middleware)
- View all contact submissions in a table
- View full message details
- Delete contact messages

## Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | Next.js 16, React 19, Tailwind CSS |
| Backend | Next.js API Routes |
| Database | MongoDB (Mongoose) |
| Validation | Zod |
| Authentication | JWT (jsonwebtoken) |

## MongoDB Collections

| Collection | Purpose |
|------------|---------|
| `admin_users` | Admin login credentials |
| `contact_messages` | Contact form submissions |

## Prerequisites

- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

## Setup

### 1. Clone and install dependencies

```bash
cd hospital-management-system/website
npm install

cd ../admin
npm install
```

### 2. Configure environment variables

**Website** — copy `website/.env.example` to `website/.env.local`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/hospital_management
```

**Admin** — copy `admin/.env.example` to `admin/.env.local`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/hospital_management
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

Use the **same** `MONGODB_URI` in both apps so they share one database.

### 3. Seed the default admin user

From the `website` folder (with MongoDB running):

```bash
npm run seed
```

Default credentials:
- **Email:** `admin@hospital.com`
- **Password:** `admin123`

Optional overrides:

```bash
ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=yourpassword npm run seed
```

### 4. Run both applications

**Terminal 1 — Website:**
```bash
cd website
npm run dev
```
Open http://localhost:3000

**Terminal 2 — Admin Panel:**
```bash
cd admin
npm run dev
```
Open http://localhost:3001

## API Endpoints

### Website
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Submit contact form |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Admin login |
| POST | `/api/auth/logout` | Admin logout |
| GET | `/api/auth/me` | Current session |
| GET | `/api/contacts` | List all contacts |
| GET | `/api/contacts/[id]` | Get one contact |
| DELETE | `/api/contacts/[id]` | Delete contact |

## Testing the Flow

1. Start MongoDB and both Next.js apps.
2. Run `npm run seed` in the website folder.
3. Visit http://localhost:3000/contact and submit the form.
4. Log in at http://localhost:3001/login with `admin@hospital.com` / `admin123`.
5. Open **Contact Messages** to view and manage submissions.

## Production Build

```bash
cd website && npm run build && npm start
cd admin && npm run build && npm start
```

## Deliverables Checklist

- [x] Complete source code
- [x] Responsive public website (5 pages)
- [x] Separate admin panel
- [x] MongoDB integration
- [x] Backend API integration
- [x] README documentation

## License

Learning project — free to use for educational purposes.
