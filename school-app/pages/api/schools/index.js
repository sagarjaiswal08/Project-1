import { getPool } from '../../../lib/db';
import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

export const config = {
  api: { bodyParser: false },
};

function ensureDirSync(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

export default async function handler(req, res) {
  const pool = getPool();

  if (req.method === 'GET') {
    try {
      const [rows] = await pool.query('SELECT id, name, address, city, state, contact, image, email_id FROM schools ORDER BY id DESC');
      return res.status(200).json({ ok: true, data: rows });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ ok: false, error: 'DB_ERROR' });
    }
  }

  if (req.method === 'POST') {
    // Parse multipart form
    const uploadDir = path.join(process.cwd(), 'public', 'schoolImages');
    ensureDirSync(uploadDir);

    const form = formidable({
      multiples: false,
      uploadDir,
      keepExtensions: true,
      filename: (name, ext, part, form) => {
        const timestamp = Date.now();
        const safeBase = path.parse(part.originalFilename || 'image').name.replace(/[^a-z0-9-_]+/gi, '_');
        return `${safeBase}_${timestamp}${ext}`;
      },
      filter: (part) => part.mimetype && part.mimetype.startsWith('image/'),
    });

    try {
      const { fields, files } = await new Promise((resolve, reject) => {
        form.parse(req, (err, fields, files) => {
          if (err) reject(err);
          else resolve({ fields, files });
        });
      });

      const name = (fields.name || '').toString().trim();
      const address = (fields.address || '').toString().trim();
      const city = (fields.city || '').toString().trim();
      const state = (fields.state || '').toString().trim();
      const contact = (fields.contact || '').toString().trim();
      const email_id = (fields.email_id || '').toString().trim();

      if (!name || !address || !city || !state || !contact || !email_id) {
        return res.status(400).json({ ok: false, error: 'MISSING_FIELDS' });
      }
      if (!/^\d{7,15}$/.test(contact)) {
        return res.status(400).json({ ok: false, error: 'INVALID_CONTACT' });
      }
      if (!/^\S+@\S+\.\S+$/.test(email_id)) {
        return res.status(400).json({ ok: false, error: 'INVALID_EMAIL' });
      }

      const file = files.image;
      if (!file) {
        return res.status(400).json({ ok: false, error: 'IMAGE_REQUIRED' });
      }

      // formidable v3 returns file object directly if single file
      const filepath = Array.isArray(file) ? file[0].filepath : file.filepath;
      const filename = Array.isArray(file) ? path.basename(file[0].filepath) : path.basename(file.filepath);

      const imagePublicPath = `/schoolImages/${filename}`;

      const [result] = await pool.query(
        'INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [name, address, city, state, contact, imagePublicPath, email_id]
      );

      return res.status(201).json({ ok: true, id: result.insertId, image: imagePublicPath });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ ok: false, error: 'UPLOAD_OR_DB_ERROR' });
    }
  }

  return res.status(405).json({ ok: false, error: 'METHOD_NOT_ALLOWED' });
}
