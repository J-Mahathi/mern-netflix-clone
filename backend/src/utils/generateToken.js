const jwt = require("jsonwebtoken");
const { ENVI_VARS } = require("../config/enviVar.js");

const generateTokenAndSetCookie = (userId, res) => {
  const token = jwt.sign({ userId }, ENVI_VARS.JWT_SECRET, {
    expiresIn: "15d",
  });

  res.cookie("jwt-netflix", token, {
    maxAge: 15 * 24 * 60 * 60 * 1000, // 15 days in ms
    httpOnly: true, // this req is only accessible via browser not through js
    sameSite: "strict",
    secure: ENVI_VARS.NODE_ENV !== "development"
  });
  return token;
};

module.exports = { generateTokenAndSetCookie };