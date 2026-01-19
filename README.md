# Civic Data API

A lightweight, read-only Node.js and Express API providing structured access to public facility data like clinics and libraries. This project focuses on clarity and API design over engineering complexity.

---

## Purpose and Features
The API facilitates transparent access to civic data for web frontends and research.
* List and filter facilities by region or category.
* Retrieve detailed facility information.
* Versioned endpoints (/api/v1) using static JSON data.
* No database or authentication requirements.

## Tech Stack
* Node.js (v18+)
* Express
* JSON Mock Data

---

## Getting Started
1. **Install**: `npm install`
2. **Run**: `npm start`
3. **Access**: `http://localhost:3000`

---

## API Endpoints
| Action | Endpoint |
| :--- | :--- |
| List all facilities | GET /api/v1/facilities |
| Filter by region | GET /api/v1/facilities?region=Gauteng |
| Filter by category | GET /api/v1/facilities?category=clinic |
| Get single facility | GET /api/v1/facilities/{id} |
| Health check | GET /health |

---

## Design and Versioning
This API uses RESTful structures and URL versioning (/api/v1) to ensure stability for consumers. It is designed for civic reuse in dashboards, maps, and community tools.

## Future Improvements
* Pagination, sorting, and search.
* OpenAPI/Swagger documentation.
* Database integration.

