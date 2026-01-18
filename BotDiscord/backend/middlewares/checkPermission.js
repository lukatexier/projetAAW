
// Middleware pour vérifier si l'utilisateur a la permission de modifier l'EDT
function checkPermission(req, res, next) {
  const userId = req.user.discord_id;   // ID de l'utilisateur connecté
  const targetId = req.params.id;       // ID de l'EDT à modifier
  const isAdmin = req.isAdmin;          // défini par checkAdmin

  
  if (!isAdmin && userId !== targetId) {
    return res.status(403).json({ error: "Accès refusé" });
  }

  
  next();
}

module.exports = checkPermission;
