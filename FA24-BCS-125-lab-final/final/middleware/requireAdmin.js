// Sends visitors who are not logged in to the admin login page
module.exports = (req, res, next) => {
  if (!req.session.isAdmin) {
    req.flash("info", "Please log in first");
    return res.redirect("/admin/login");
  }
  res.locals.showLogout = true;
  next();
};
