const crypto = require("crypto");
require("dotenv").config();
const { sign, verify } = require("./jwt");

const generateUid = (len = 16) => {
  const uid = crypto.randomBytes(len).toString("hex").substring(0, 32);
  return uid;
};

const verifyToken = async (authToken) => {
  return { status: !!verify(authToken, process.env.JWT_SECRET) };
};

const getToken = (req, res) => {
  try {
    const { password } = req.body;
    if (new String(password).valueOf() === new String(process.env.ADMIN_SECRET).valueOf()) {
      const token = sign({ status: true }, process.env.JWT_SECRET, 24 * 60 * 60);
      res.cookie("token", token, {
        maxAge: 1 * 24 * 60 * 60 * 1000,
        httpOnly: true,
				samesite: "none",
      });
      res.json({ status: true });
    } else {
      res.json({ status: false });
    }
  } catch (e) {
    res.json({ status: false });
  }
  return
};

const resolveToken = async (req, res, next) => {
  const { token } = req.cookies;
  const authData = await verifyToken(token);
  if (!authData.status) {
    res.status(401).json({
      status: false,
      msg: "unauthorised access",
    });
  } else {
    next();
  }
};

module.exports = {
  generateUid,
  verifyToken,
  resolveToken,
  getToken
};
