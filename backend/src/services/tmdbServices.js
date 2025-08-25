const axios = require("axios");
const { ENVI_VARS } = require("../config/enviVar.js");

const fetchFromTMDB = async (url) => {
  const options = {
    headers: {
      accept: "application/json",
      Authorization: "Bearer " + ENVI_VARS.TMDB_API_KEY,
    },
  };
  const response = await axios.get(url, options);

  if (response.status !== 200) {
    throw new Error("Failed to fetch data from TMDB" + response.statusText);
  }
  return response.data;
};

module.exports = {
    fetchFromTMDB
}
