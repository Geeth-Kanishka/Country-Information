const express = require("express");
const router = express.Router();
const axios = require("axios");

router.get("/countries", async (req, res) => {
  try {
    const response = await axios.get("https://restcountries.com/v3.1/all");
    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Error fetching country data" });
  }
});

router.post("/countries/name/", async (req, res) => {
  const { name } = req.body;
  try {
    const response = await axios.get(`https://restcountries.com/v3.1/name/${name}`);
    if (response.data.length > 0) {
      const countryData = response.data[0];
      const currencies = countryData.currencies
        ? Object.values(countryData.currencies)
            .map((currency) => `${currency.name} (${currency.symbol})`)
            .join(", ")
        : "Nothing found";
      const languages = countryData.languages
        ? Object.values(countryData.languages).join(", ")
        : "Nothing found";

      const formattedData = {
        name: countryData.name.common,
        capital: countryData.capital,
        currency: currencies,
        languages: languages,
        flag: countryData.flags?.png || "empty",
      };
      return res.status(200).json(formattedData);
    }
    return res.status(404).json({ error: "Country not found" });
  } catch (error) {
    console.error(error);
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ error: "Country not found" });
    }
    return res.status(500).json({ error: "Error fetching country data by name" });
  }
});

router.get("/countries/code/:code", async (req, res) => {
  const { code } = req.params;
  console.log(code);
  try {
    const response = await axios.get(`https://restcountries.com/v3.1/name/${code}`);
    //console.log(response)
    res.status(200).json(response.data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error fetching country data by name" });
  }
});

module.exports = router;
