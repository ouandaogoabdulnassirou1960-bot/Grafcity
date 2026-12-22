// Serveur de STARK. Contrat : POST { message } -> { answer, sources: [{title, url}] }
// Mets ICI ton propre code d'IA dans maReponse().
async function maReponse(message) {
  return { answer: "Test : j'ai bien reçu « " + message + " ».", sources: [] };
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Méthode non autorisée." });
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  if (!message || message.length > 8000) return res.status(400).json({ error: "Écris une question (8 000 caractères maximum)." });
  try {
    return res.status(200).json(await maReponse(message));
  } catch (err) {
    return res.status(502).json({ error: "Erreur du serveur." });
  }
};
