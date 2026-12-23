// Proxy same-origin -> Apps Script doPost (sendNota / uploadPdf / saveClient / deleteClient)
var EXEC = 'https://script.google.com/macros/s/AKfycbyzBxa6m4dWflxr8-dasLIIzQAdIndC6q4smRdK1AHPtHu7PIuQ7hwLZ8L4Id_Fws7EuA/exec';
module.exports = async function (req, res) {
  try {
    var body = req.body || {};
    if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
    var r = await fetch(EXEC, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    var text = await r.text();
    res.setHeader('Content-Type', 'application/json');
    res.status(200).send(text);
  } catch (err) {
    res.status(500).json({ ok: false, error: String(err && err.message ? err.message : err) });
  }
};
