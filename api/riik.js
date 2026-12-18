// Riigipõhine külastuste loendamine.
// Loeb ainult riigikoodi (x-vercel-ip-country), ei salvesta nime ega IP-aadressi.
// Tõstab CountAPI võtit tsarinna-riik-<RIIGIKOOD>, nt tsarinna-riik-EE.
module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  var country = String(req.headers['x-vercel-ip-country'] || 'XX').toUpperCase();
  if (!/^[A-Z]{2}$/.test(country)) country = 'XX';
  try {
    var r = await fetch('https://countapi.mileshilliard.com/api/v1/hit/tsarinna-riik-' + country);
    var d = await r.json();
    res.status(200).json({ country: country, value: (d && d.value !== undefined) ? d.value : null });
  } catch (e) {
    res.status(200).json({ country: country, value: null });
  }
};
