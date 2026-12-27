export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'public, max-age=300');

  return res.status(200).json({
    whatsappNumber: process.env.WHATSAPP_NUMBER || ''
  });
}
