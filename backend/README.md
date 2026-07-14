# FitSphere Pro - Spring Boot Backend

## Overview

Java Spring Boot REST API for the FitSphere Pro gym membership website. Connects to a PostgreSQL database (Supabase) with JPA/Hibernate.

## Tech Stack

- **Java 17** + **Spring Boot 3.2.5**
- **Spring Data JPA** (Hibernate)
- **PostgreSQL** (Supabase)
- **Maven** build system

## API Endpoints

### Content (GET)
| Endpoint | Description |
|---|---|
| `GET /api/branches` | All Hyderabad branch locations |
| `GET /api/branches/{id}` | Single branch by ID |
| `GET /api/plans` | All membership plans |
| `GET /api/facilities` | All facilities |
| `GET /api/trainers` | All certified trainers |
| `GET /api/classes` | All fitness classes |
| `GET /api/gallery` | All gallery images |
| `GET /api/testimonials` | All member testimonials |
| `GET /api/faqs` | All FAQ entries |
| `GET /api/stats` | Homepage statistics |

### Forms (POST)
| Endpoint | Description |
|---|---|
| `POST /api/register` | Submit membership registration |
| `POST /api/contact` | Submit contact form message |
| `POST /api/newsletter` | Subscribe to newsletter |
| `POST /api/payment` | Process demo payment |

## Running Locally

### Prerequisites
- Java 17+
- Maven 3.8+
- PostgreSQL database (or Supabase project)

### Steps

1. Set environment variables:
```bash
export SUPABASE_DB_URL=jdbc:postgresql://<host>:5432/postgres
export SUPABASE_DB_USER=postgres
export SUPABASE_DB_PASSWORD=your-password
```

2. Build and run:
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

3. The API will be available at `http://localhost:8080/api/`

4. The `DataSeeder` component automatically seeds the database on first startup if tables are empty.

## Frontend Integration

The React frontend (`src/`) automatically tries the Spring Boot API first, then falls back to direct Supabase queries if the backend is not running. Set `VITE_API_BASE_URL` in `.env` to point to your backend.
