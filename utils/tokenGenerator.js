const crypto = require("crypto");
const { getSecretFromDB } = require("./mockDb");

const generateToken = async (email) => {
  try {
    const secret = await getSecretFromDB();

    return crypto
      .createHmac("sha256", secret)
      .update(email)
      .digest("base64");
  } catch (error) {
    
    console.error("Error generating token:", error);// THE BUG: Empty catch block.
    throw new Error("Token generation failed"); // Error is swallowed and undefined is returned.
  }
};

module.exports = { generateToken };
