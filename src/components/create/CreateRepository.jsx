import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import "./createRepository.css";

const API_URL = "https://gitforge-backend-mt12.onrender.com";

const CreateRepository = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState(true);
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState([]);

  const handleCreateRepository = async (e) => {
    e.preventDefault();

    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("User not logged in!");
      return;
    }

    if (!name.trim()) {
      alert("Repository name is required!");
      return;
    }

    try {
      setLoading(true);

      // STEP 1: Create repository in MongoDB
      const response = await axios.post(`${API_URL}/repo/create`, {
        owner: userId,
        name: name.trim(),
        description: description.trim(),
        visibility: visibility,
      });

      console.log("Repository created:", response.data);

      // IMPORTANT:
      // Backend returns repositoryID
      const repositoryId = response.data.repositoryID;

      if (!repositoryId) {
        throw new Error("Repository ID not received!");
      }

      console.log("Repository ID:", repositoryId);

      // STEP 2: Upload files to AWS S3
      if (files.length > 0) {
        const formData = new FormData();

        // Backend upload controller expects repositoryId
        formData.append("repositoryId", repositoryId);

        files.forEach((file) => {
          const filePath =
            file.webkitRelativePath || file.name;

          formData.append("files", file, filePath);
        });

        console.log(
          "Uploading files:",
          files.length
        );

        const uploadResponse = await axios.post(
          `${API_URL}/repo/upload-files`,
          formData
        );

        console.log(
          "Files uploaded:",
          uploadResponse.data
        );
      }

      // STEP 3: Success
      alert("Repository created successfully!");

      setName("");
      setDescription("");
      setVisibility(true);
      setFiles([]);

      navigate("/");
    } catch (err) {
      console.error(
        "Error creating repository:",
        err
      );

      if (err.response) {
        alert(
          err.response.data?.error ||
            err.response.data?.message ||
            "Failed to create repository!"
        );
      } else {
        alert(
          err.message ||
            "Server error! Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="create-repository-page">
        <div className="create-repository-container">

          <div className="create-repository-header">
            <h1>Create a new repository</h1>

            <p>
              A repository contains all project files,
              including the revision history.
            </p>
          </div>

          <form
            className="create-repository-form"
            onSubmit={handleCreateRepository}
          >

            {/* Repository Name */}
            <div className="form-group">
              <label htmlFor="repo-name">
                Repository name <span>*</span>
              </label>

              <input
                id="repo-name"
                type="text"
                placeholder="my-awesome-project"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                autoComplete="off"
                disabled={loading}
              />

              <small>
                Great repository names are short and
                memorable.
              </small>
            </div>

            {/* Description */}
            <div className="form-group">
              <label htmlFor="repo-description">
                Description{" "}
                <span className="optional">
                  (optional)
                </span>
              </label>

              <textarea
                id="repo-description"
                placeholder="Describe your repository..."
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
                rows="4"
                disabled={loading}
              />
            </div>

            {/* Project Files */}
            <div className="form-group">
              <label htmlFor="project-files">
                Project files
              </label>

              <input
                id="project-files"
                type="file"
                webkitdirectory=""
                directory=""
                multiple
                onChange={(e) =>
                  setFiles(
                    Array.from(e.target.files)
                  )
                }
                disabled={loading}
                style={{ height: "100%" }}
              />

              <small>
                Select your complete project folder.
              </small>

              {files.length > 0 && (
                <small>
                  {files.length} file
                  {files.length > 1 ? "s" : ""} selected.
                </small>
              )}
            </div>

            {/* Visibility */}
            <div className="visibility-section">
              <h3>Visibility</h3>

              <label className="visibility-option">
                <input
                  type="radio"
                  name="visibility"
                  checked={visibility === true}
                  onChange={() =>
                    setVisibility(true)
                  }
                  disabled={loading}
                />

                <div>
                  <strong>Public</strong>

                  <p>
                    Anyone on the internet can see
                    this repository.
                  </p>
                </div>
              </label>

              <label className="visibility-option">
                <input
                  type="radio"
                  name="visibility"
                  checked={visibility === false}
                  onChange={() =>
                    setVisibility(false)
                  }
                  disabled={loading}
                />

                <div>
                  <strong>Private</strong>

                  <p>
                    You choose who can see and access
                    this repository.
                  </p>
                </div>
              </label>
            </div>

            {/* Buttons */}
            <div className="create-repository-actions">

              <button
                type="button"
                className="cancel-btn"
                onClick={() => navigate("/")}
                disabled={loading}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="create-btn"
                disabled={loading}
              >
                {loading
                  ? "Creating..."
                  : "Create repository"}
              </button>

            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default CreateRepository;