"use strict";

var jwt = require("jsonwebtoken");
var authMiddleware = function authMiddleware(req, res, next) {
  var authHeader = req.headers.authorization;
  if (!(authHeader !== null && authHeader !== void 0 && authHeader.startsWith("Bearer "))) {
    return res.status(401).json({
      message: "Authorization token is missing."
    });
  }
  var token = authHeader.split(" ")[1];
  try {
    var decoded = jwt.verify(token, process.env.JWT_SECRET || "development-secret");
    req.user = decoded;
    return next();
  } catch (_error) {
    return res.status(401).json({
      message: "Token is invalid or expired."
    });
  }
};
module.exports = authMiddleware;