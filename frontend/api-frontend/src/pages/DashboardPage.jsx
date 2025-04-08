import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import styles from "./DashboardPage.module.css";

const DashboardPage = () => {
  const navigate = useNavigate();
  const [apiKeyName, setApiKeyName] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [apiKeyError, setApiKeyError] = useState("");
  const [countryName, setCountryName] = useState("");
  const [countryError, setCountryError] = useState("");
  const [countryData, setCountryData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCreateApiKey = async () => {
    const name = document.getElementById("apiName-index").value;
    if (!name) {
      setApiKeyError("Please enter a name for the API key");
      return;
    }
    setApiKeyError("");
    try {
      const response = await fetch("http://localhost:3000/apiKeys/create", {
        method: "POST",
        credentials: "include",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: name }),
      });

      const data = await response.json();
      if (response.ok) {
        setApiKey(data.apiKey.key);
        setApiKeyName("");
      } else {
        if (data.redirectTo) {
          navigate("/");
        }
        setApiKeyError(data.error || "API key creation failed!");
      }
    } catch (error) {
      console.error("API key creation failed!", error);
      setApiKeyError("An error occurred!");
    }
  };

  const handleCountrySubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setCountryError("");
    setCountryData(null);

    if (!countryName.trim()) {
      setCountryError("Please enter a country name.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/countries/name", {
        method: "POST",
        credentials: "include",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
          "Content-Type": "application/json",
          "X-API-Key": apiKey,
        },
        body: JSON.stringify({ name: countryName }),
      });

      const data = await response.json();

      if (response.ok) {
        setCountryData(data);
      } else {
        if (data.redirectTo) {
          navigate("/");
        }
        setCountryError(data.error || "Country not found!");
      }
    } catch (error) {
      console.error("Country fetch failed!", error);
      setCountryError("An error occurred!");
    }
    setLoading(false);
  };

  return (
    <>
      <div className={styles.dashboard_container_small}>
        <div className={styles.top_container}>
          <div className={styles.form_container}>
            <input
              id="apiName-index"
              type="text"
              placeholder="Enter API key name"
              required
              value={apiKeyName}
              onChange={(e) => setApiKeyName(e.target.value)}
              autoComplete="off"
            />
            <button
              // className="dash-button"
              // id="createApiKey"
              onClick={handleCreateApiKey}>
              Create API Key
            </button>
          </div>
          <div style={{ borderLeft: "2px solid gray", height: "100px" }}></div>
          <div className={styles.info_area}>
            <div className={styles.info_container}>
              <FontAwesomeIcon icon={faCircleInfo} />
              <span>Create new API key</span>
            </div>
            {apiKeyError && (
              <div
                className={styles.api_error_container}
                id="api-error">
                <i class="fa fa-exclamation-triangle"></i>
                <span
                  id="apiKeyMessage"
                  className={styles.apiKeyMessage}>
                  {apiKeyError}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={styles.dashboard_container_small}>
        <div className={styles.top_container}>
          <div className={styles.form_container}>
            <form
              className={styles.countryForm}
              onSubmit={handleCountrySubmit}>
              <input
                type="text"
                id="apiKeyInput"
                value={apiKey}
                placeholder="Enter your API key here"
                required
                onChange={(e) => setApiKey(e.target.value)}
                autoComplete="off"
              />
              <input
                type="text"
                id="countryName"
                onChange={(e) => setCountryName(e.target.value)}
                name="country"
                placeholder="Enter country name"
                required
              />
              <button type="submit">Get Country Info</button>
            </form>
          </div>
          <div style={{ borderLeft: "2px solid gray", height: "170px" }}></div>
          <div className={styles.info_area}>
            <div className={styles.info_container}>
              <FontAwesomeIcon icon={faCircleInfo} />
              <span>Enter your API key and country name</span>
            </div>
            {countryError && (
              <div className={styles.country_error_container}>
                <i className="fa fa-exclamation-triangle"></i>
                <span>{countryError}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={styles.dashboard_container}>
        {loading && (
          <div className={styles.spinner_container}>
            <FontAwesomeIcon
              icon={faSpinner}
              spin
            />
          </div>
        )}
        {countryData && (
          <div id="results">
            <table border="1">
              <thead>
                <tr>
                  <th>Country Name</th>
                  <th>Capital</th>
                  <th>Currency</th>
                  <th>Languages</th>
                  <th>Flag</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{countryData.name}</td>
                  <td>{countryData.capital}</td>
                  <td>{countryData.currency}</td>
                  <td>{countryData.languages}</td>
                  <td>
                    <img
                      src={countryData.flag}
                      alt={`Flag of ${countryData.name}`}
                      width="50"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className={styles.dashboard_container_small_flag}>
        {countryData && (
          <div id="results-flag">
            <img
              id="countryFlag"
              src={countryData.flag}
              alt="Country Flag"
              width="200"
              style={{ marginTop: "10px" }}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default DashboardPage;
