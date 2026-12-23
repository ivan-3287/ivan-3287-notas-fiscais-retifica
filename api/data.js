// Proxy same-origin -> Apps Script (evita CORS no navegador). GET ?api=getData | getNota&numero=335 | hasSenha | getPdfUrl&numero=335 | getHistorico | verificarDrive
// Repassa todos os parâmetros da query (api, numero, auth) para o Apps Script.
var EXEC = 'https://script.google.com/macros/s/AKfycby_ZbM6IGgYQ9xDqBoS7U6rFBZk3I5IJ2mPMpYNveizK8HqpEyNS35ydjQFWaRwV5kO/exec';
module.exports = async function (req, res) {
  try {
    var params = new URLSearchParams(req.query || {});
    if (!params.get('api')) params.set('api', 'getData');
    var url = EXEC + '?' + params.toString();
    var r = await fetch(url, { redirect: 'follow' });
    var text = await r.text();
    res.setHeader('Content-Type', 'application/json');
    res.status(200).send(text);
  } catch (err) {
    res.status(500).json({ ok: false, error: String(err && err.message ? err.message : err) });
  }
};
