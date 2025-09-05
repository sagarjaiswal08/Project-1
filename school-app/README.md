# School App (Next.js + MySQL)

Two pages:
- `/addSchool` — add a school using a validated form (react-hook-form), upload image to `public/schoolImages`, and save to MySQL.
- `/showSchools` — display schools like an e-commerce grid (name, address, city, image).

## 1) Prereqs

- Node.js 18+
- MySQL server (create a database, e.g. `schooldb`)

## 2) Setup

```bash
npm install
cp .env.example .env.local
# Edit .env.local with your DB credentials
```

Create the table:

```sql
CREATE TABLE IF NOT EXISTS schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  contact BIGINT NOT NULL,
  image TEXT NOT NULL,
  email_id TEXT NOT NULL
);
```

## 3) Run locally

```bash
npm run dev
# open http://localhost:3000/addSchool
# open http://localhost:3000/showSchools
```

> Images are saved to `public/schoolImages/`. The app will create this folder if missing.

## 4) Deploying

- **Self-host/Render/Railway**: works out of the box (filesystem is writable).
- **Vercel/Netlify**: their serverless file system is **not persistent**. For production deploys there,
  swap the image saving to a third-party (e.g., Cloudinary/AWS S3) and store only the URL in DB.

## 5) Tech

- Next.js (Pages Router)
- API route parses `multipart/form-data` with `formidable`
- MySQL via `mysql2/promise`
- Client form validation via `react-hook-form`

## 6) Folder Structure

```
school-app/
  lib/db.js
  pages/
    _app.jsx
    addSchool.jsx
    showSchools.jsx
    api/schools/index.js
  public/
    schoolImages/        # uploaded images
  styles/globals.css
  .env.example
  next.config.js
  package.json
  README.md
```
