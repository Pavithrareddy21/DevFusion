# StayEase Hotel Booking - Fixed Project Package

## What was fixed
- Repaired broken frontend search form component.
- Aligned frontend auth flow with backend JWT response shape.
- Fixed booking payload mismatch between frontend and backend.
- Added missing backend endpoints:
  - `GET /api/auth/me`
  - `GET /api/hotels/{id}`
  - `GET /api/hotels/search`
  - `GET /api/rooms/{id}`
  - `GET /api/rooms/available`
  - `GET /api/bookings/my`
  - admin create/update/status endpoints
- Expanded hotel and room models to support richer UI fields.
- Refreshed UI styling with a more premium glassmorphism look and stronger color contrast.
- Made backend config environment-driven for easier local deployment.

## Run frontend
```bash
cd frontend
npm install
npm start
```

## Build frontend
```bash
cd frontend
npm install
npm run build
```

## Run backend
Make sure MySQL is running, then create/update these values as needed:
- `SPRING_DATASOURCE_URL`
- `SPRING_DATASOURCE_USERNAME`
- `SPRING_DATASOURCE_PASSWORD`
- `APP_CORS_ALLOWED_ORIGIN`

Example:
```bash
cd backend/web/web
export SPRING_DATASOURCE_URL="jdbc:mysql://localhost:3306/hotel_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
export SPRING_DATASOURCE_USERNAME="root"
export SPRING_DATASOURCE_PASSWORD="root"
export APP_CORS_ALLOWED_ORIGIN="http://localhost:3000"
./mvnw spring-boot:run
```

## Important note
The frontend build was verified successfully in this environment.
The backend source was fixed and aligned carefully, but full Maven runtime verification was not possible here because external Maven dependency download is blocked in this environment.
