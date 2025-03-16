const bcrypt = require("bcrypt");

const generateHash = async (string) => {
  const salt = await bcrypt.genSalt(10);
  const hashedpassword = await bcrypt.hash(string, salt);
  return hashedpassword;
};

const verifypassword = async (password, hashedPassword) => {
  try {
    const isMatch = await bcrypt.compare(password, hashedPassword);
    return isMatch;
  } catch (error) {
    console.error(error);
    return false;
  }
};

module.exports = { generateHash, verifypassword };
