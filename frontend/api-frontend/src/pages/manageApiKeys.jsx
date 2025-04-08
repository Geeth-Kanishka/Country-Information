import React, { useState, useEffect } from "react";
import styles from "./manageApiKeys.module.css";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";

const ManageApiKeys = () => {
  const navigate = useNavigate();
  const [apiKeys, setApiKeys] = useState([]);
  const [apiKey, setApiKey] = useState("");
  const [error, setError] = useState("");
  const [newApiKeyName, setNewApiKeyName] = useState("");

  const fetchApiKeys = async () => {
    try {
      const response = await fetch("http://localhost:3000/apiKeys/list", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      if (response.ok) {
        setApiKeys(data.apiKeys || []);
      } else {
        if (data.redirectTo) {
          navigate("/");
        }
        setError(data.error || "Failed to fetch API keys");
      }
    } catch (error) {
      setError("error while fetching API keys");
      console.error("Error fetching API keys:", error);
    }
  };

  useEffect(() => {
    fetchApiKeys();
  }, []);

  const handleCreateApiKey = async () => {
    if (!newApiKeyName) {
      setError("Please enter a name");
      return;
    }
    setError("");

    try {
      const response = await fetch("http://localhost:3000/apiKeys/create", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: newApiKeyName }),
      });

      const data = await response.json();

      if (response.ok) {
        setApiKey(data.apiKey.key);
        fetchApiKeys();
        setNewApiKeyName("");
      } else {
        if (data.redirectTo) {
          navigate("/");
        }
        setError(data.error || "API key creation failed!");
      }
    } catch (error) {
      setError("error while creating the API key");
      console.error("Error creating API key:", error);
    }
  };

  const handleRegenerate = async (keyId) => {
    setError("");
    try {
      const response = await fetch("http://localhost:3000/apiKeys/regenerate", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ keyId: keyId }),
      });

      const data = await response.json();
      if (response.ok) {
        setApiKey(data.apiKey.newkey);
        fetchApiKeys();
        setNewApiKeyName("");
      } else {
        if (data.redirectTo) {
          navigate("/");
        }
        setError(data.error || "API key update failed!");
      }
    } catch (error) {
      setError("error while update the API key");
      console.error("Error update API key:", error);
    }
  };

  const handleDeleteApiKey = async (keyId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this key?");
    if (!confirmDelete) return;
    try {
      const response = await fetch(`http://localhost:3000/apiKeys/${keyId}`, {
        method: "DELETE",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();
      if (data.success) {
        fetchApiKeys();
      } else {
        if (data.redirectTo) {
          navigate("/");
        }
        setError("error while deleting the API key");
      }
    } catch (error) {
      setError("error while deleting the API key");
      console.error("Error deleting API key:", error);
    }
  };

  const handleCopyApiKey = (key) => {
    navigator.clipboard.writeText(key);
    alert("API Key copied to clipboard");
    setApiKey("");
  };

  return (
    <div>
      <div className={styles.manage_api_container}>
        <div className={styles.create_top_container}>
          <div className={styles.create_container}>
            <input
              type="text"
              value={newApiKeyName}
              onChange={(e) => setNewApiKeyName(e.target.value)}
              placeholder="Enter API key name"
              required
              autoComplete="off"
            />
            <button
              // className="dash-button"
              onClick={handleCreateApiKey}>
              Create API Key
            </button>
          </div>
          <div>
            <div className={styles.info_container}>
              <FontAwesomeIcon icon={faCircleInfo} />
              <span className={styles.apiKey_text}>Please Copy your key once its generated</span>
            </div>
            {apiKey && (
              <div
                className={styles.info_container}
                id="api-key">
                <i className="fa fa-key"></i>
                <span className={styles.apiKey_text}>{apiKey}</span>
                <button
                  className={styles.copy_btn}
                  onClick={() => handleCopyApiKey(apiKey)}>
                  Copy
                </button>
              </div>
            )}
          </div>
        </div>

        {error && (
          <div
            className={styles.manage_error_container}
            id="manage-error">
            <i className="fa fa-exclamation-triangle"></i>
            <span
              id="manageError"
              className={styles.manageErrorMessage}>
              {error}
            </span>
          </div>
        )}

        {apiKeys.length > 0 ? (
          <table border="1">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                {/* <th>Key</th> */}
                <th>Last Used</th>
                <th>Created at</th>
                <th>Usage Count</th>
                {/* <th></th> */}
                <th></th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {apiKeys.map((key, index) => (
                <tr key={key.id}>
                  <td>{index + 1}</td>
                  <td>{key.name}</td>
                  {/* <td>{key.key}</td> */}
                  <td>{key.last_used}</td>
                  <td>{key.created_at}</td>
                  <td>{key.usage_count}</td>
                  {/* <td>
                    <button
                      className="copy-btn"
                      onClick={() => handleCopyApiKey(key.key)}>
                      Copy
                    </button>
                  </td> */}
                  <td>
                    <button
                      className="dlt-btn"
                      onClick={() => handleDeleteApiKey(key.id)}>
                      Delete
                    </button>
                  </td>
                  <td>
                    <button
                      className="reg-btn"
                      onClick={() => handleRegenerate(key.id)}>
                      Regenerate
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p
            className={styles.noKeyMessage}
            id="noKeyMessage">
            No API keys found.
          </p>
        )}
      </div>
    </div>
  );
};

export default ManageApiKeys;
