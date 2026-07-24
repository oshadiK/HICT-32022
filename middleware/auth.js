const jwt = require('jsonwebtoken');

// Week 4 debt, named out loud: this belongs in an environment variable,
// not hardcoded in a file that gets pushed to Git. Fixed in Week 7.
const SECRET_KEY = 'hict32022-super-secret-key';

// The bouncer: reads the wristband (the token) before letting a
// request reach a protected route.
function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({
      message: 'No token provided. Please log in.'
    });
  }

  // Header looks like "Bearer <token>" — take the second half.
  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded; // hand the user on to the route
    next();              // let the request through
  } catch (error) {
    return res.status(403).json({
      message: 'Invalid or expired token.'
    });
  }
}

module.exports = { verifyToken, SECRET_KEY };
