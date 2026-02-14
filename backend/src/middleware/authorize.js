module.exports = function authorize(allowedRoles = []) {
  if (typeof allowedRoles === 'string') allowedRoles = [allowedRoles];
  return (req, res, next) => {
    if (!req.userRole) return res.status(401).json({ message: 'Missing user role' });
    if (allowedRoles.length && !allowedRoles.includes(req.userRole)) return res.status(403).json({ message: 'Forbidden' });
    next();
  };
};
