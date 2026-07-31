const express = require('express');
const { v2: cloudinary } = require('cloudinary');

const app = express();
app.use(express.json());

const FOLDER         = 'wedding-party';
const ARCHIVE_FOLDER = 'wedding-party-archive'; // soft delete hedefi

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

function checkAdmin(req, res) {
  const secret = process.env.ADMIN_SECRET;
  if (!secret)                                    { res.status(500).json({ error: 'ADMIN_SECRET tanımlanmamış.' }); return false; }
  if (req.headers['x-admin-secret'] !== secret)   { res.status(403).json({ error: 'Yetkisiz.' });                  return false; }
  return true;
}

function thumbUrl(publicId) {
  return cloudinary.url(publicId, {
    width: 600, height: 600, crop: 'limit',
    quality: 'auto', fetch_format: 'auto', secure: true,
  });
}

// Generate signed upload params — description ayrıca kaydedilir (imzayı basit tut)
app.get('/api/upload-signature', (req, res) => {
  const timestamp    = Math.round(Date.now() / 1000);
  const paramsToSign = { folder: FOLDER, timestamp };
  const signature    = cloudinary.utils.api_sign_request(paramsToSign, process.env.CLOUDINARY_API_SECRET);

  res.json({
    signature,
    timestamp,
    api_key:    process.env.CLOUDINARY_API_KEY,
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    folder:     FOLDER,
  });
});

// Upload sonrası description kaydet
app.post('/api/photos/description', async (req, res) => {
  try {
    const { public_id, description } = req.body;
    if (!public_id) return res.status(400).json({ error: 'public_id gerekli.' });
    const desc = (description || '').trim().slice(0, 300);
    if (desc) {
      await cloudinary.uploader.explicit(public_id, {
        type: 'upload',
        context: { description: desc },
      });
    }
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Açıklama kaydedilemedi.' });
  }
});

// List photos
app.get('/api/photos', async (req, res) => {
  try {
    const since  = parseInt(req.query.since) || 0;
    const result = await cloudinary.api.resources({
      type: 'upload', prefix: `${FOLDER}/`,
      max_results: 500, context: true, direction: -1,
    });

    let photos = result.resources.map(r => ({
      id:          new Date(r.created_at).getTime(),
      public_id:   r.public_id,
      url:         cloudinary.url(r.public_id, { secure: true }),
      thumb_url:   thumbUrl(r.public_id),
      description: r.context?.custom?.description || '',
      created_at:  r.created_at,
    }));

    if (since) photos = photos.filter(p => p.id > since);
    res.json(photos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Fotoğraflar alınamadı.' });
  }
});

// Verify admin secret
app.get('/api/admin/verify', (req, res) => {
  if (!checkAdmin(req, res)) return;
  res.json({ ok: true });
});

// Soft delete — fotoğrafı siler gibi görünür ama arşive taşır, kalıcı silme olmaz
app.delete('/api/photos/:publicId(*)', async (req, res) => {
  if (!checkAdmin(req, res)) return;
  try {
    const publicId   = req.params.publicId;
    const filename   = publicId.split('/').pop();
    const archiveId  = `${ARCHIVE_FOLDER}/${filename}`;
    await cloudinary.uploader.rename(publicId, archiveId, { overwrite: true });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'İşlem başarısız.' });
  }
});

// Local development entry point
if (require.main === module) {
  const path = require('path');
  const fs   = require('fs');

  app.get('/', (req, res) => res.sendFile(path.join(__dirname, '../public/index.html')));
  app.get('/admin', (req, res) => res.sendFile(path.join(__dirname, '../public/admin.html')));
  app.use(express.static(path.join(__dirname, '../public')));

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`\n💍 http://localhost:${PORT}\n`));
}

module.exports = app;
