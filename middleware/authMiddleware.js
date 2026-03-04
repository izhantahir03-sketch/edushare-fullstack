// middleware/authMiddleware.js

exports.isAdmin = (req, res, next) => {
  if (req.session && req.session.adminLoggedIn) {
    next();
  } else {
    res.redirect("/login");
  }
};