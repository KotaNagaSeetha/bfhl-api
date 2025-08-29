// Handles the logic as per assignment

function processData(dataArr) {
  const isNumeric = (s) => /^[0-9]+$/.test(s);
  const isAlpha = (s) => /^[A-Za-z]+$/.test(s);
  const isAlphaChar = (ch) => /^[A-Za-z]$/.test(ch);

  const even_numbers = [];
  const odd_numbers = [];
  const alphabets = [];
  const special_characters = [];
  const letters = [];
  let sum = 0;

  for (const token of dataArr.map(String)) {
    for (const ch of token) {
      if (isAlphaChar(ch)) letters.push(ch);
    }

    if (isNumeric(token)) {
      const n = parseInt(token, 10);
      (n % 2 === 0 ? even_numbers : odd_numbers).push(token);
      sum += n;
    } else if (isAlpha(token)) {
      alphabets.push(token.toUpperCase());
    } else {
      special_characters.push(token);
    }
  }

  const concat_string = letters
    .reverse()
    .map((c, i) => (i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()))
    .join("");

  return {
    odd_numbers,
    even_numbers,
    alphabets,
    special_characters,
    sum: String(sum),
    concat_string,
  };
}

function getMeta() {
  const fullName = (process.env.FULL_NAME || "john doe")
    .toLowerCase()
    .replace(/\s+/g, "_");
  const dob = process.env.DOB_DDMMYYYY || "17091999";
  const email = process.env.EMAIL || "john@xyz.com";
  const roll = process.env.ROLL_NUMBER || "ABCD123";
  return {
    user_id: `${fullName}_${dob}`,
    email,
    roll_number: roll,
  };
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();

  if (req.method !== "POST") {
    return res.status(405).json({ is_success: false, message: "Only POST allowed" });
  }

  try {
    const body = req.body || {};
    if (!body.data || !Array.isArray(body.data)) {
      return res.status(400).json({ is_success: false, message: "Invalid payload" });
    }
    const meta = getMeta();
    const result = processData(body.data);
    return res.status(200).json({
      is_success: true,
      ...meta,
      ...result,
    });
  } catch (e) {
    return res.status(500).json({ is_success: false, message: e.message });
  }
};
