import React, {
  useEffect,
  useMemo,
  useState,
} from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./repository.css";

const API_URL = "https://gitforge-backend-mt12.onrender.com";

const RepositoryDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [files, setFiles] = useState([]);
  const [currentPath, setCurrentPath] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileContent, setFileContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [fileLoading, setFileLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Fetch repository files
  useEffect(() => {
    const fetchFiles = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `${API_URL}/repo/${id}/files`
        );

        const data = await response.json();

        console.log(
          "Repository files response:",
          data
        );

        if (!response.ok) {
          throw new Error(
            data?.error ||
              "Failed to fetch repository files"
          );
        }

        setFiles(data.files || []);
      } catch (err) {
        console.error(
          "Error fetching repository files:",
          err
        );

        setFiles([]);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchFiles();
    }
  }, [id]);

  // Delete repository
  const handleDeleteRepository = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this repository?\n\nThis will permanently delete the repository and all its files."
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeleting(true);

      const response = await axios.delete(
        `${API_URL}/repo/delete/${id}`
      );

      console.log(
        "Delete repository response:",
        response.data
      );

      alert(
        response.data?.message ||
          "Repository deleted successfully!"
      );

      navigate("/");
    } catch (err) {
      console.error(
        "Error deleting repository:",
        err
      );

      alert(
        err.response?.data?.error ||
          "Failed to delete repository!"
      );
    } finally {
      setDeleting(false);
    }
  };

  // Create folders and files for current directory
  const currentItems = useMemo(() => {
    const folders = new Set();
    const currentFiles = [];

    files.forEach((file) => {
      const filePath = file.name;

      if (
        currentPath &&
        !filePath.startsWith(
          `${currentPath}/`
        )
      ) {
        return;
      }

      const remainingPath = currentPath
        ? filePath.slice(
            currentPath.length + 1
          )
        : filePath;

      if (!remainingPath) {
        return;
      }

      const parts = remainingPath.split("/");

      if (parts.length > 1) {
        folders.add(parts[0]);
      } else {
        currentFiles.push(file);
      }
    });

    return {
      folders: Array.from(folders).sort(),
      files: currentFiles,
    };
  }, [files, currentPath]);

  // Open folder
  const handleFolderClick = (folderName) => {
    const newPath = currentPath
      ? `${currentPath}/${folderName}`
      : folderName;

    setCurrentPath(newPath);
    setSelectedFile(null);
    setFileContent("");
  };

  // Go one folder back
  const handleBack = () => {
    if (!currentPath) {
      return;
    }

    const parts = currentPath.split("/");

    parts.pop();

    setCurrentPath(parts.join("/"));
    setSelectedFile(null);
    setFileContent("");
  };

  // Load file content
  const handleFileClick = async (filePath) => {
    try {
      setFileLoading(true);
      setSelectedFile(filePath);
      setFileContent("");

      const response = await fetch(
        `${API_URL}/repo/${id}/file?path=${encodeURIComponent(
          filePath
        )}`
      );

      const data = await response.json();

      console.log("File response:", data);

      if (!response.ok) {
        throw new Error(
          data?.error ||
            "Unable to load file."
        );
      }

      setFileContent(data.content || "");
    } catch (err) {
      console.error(
        "Error fetching file:",
        err
      );

      setFileContent(
        "Unable to load file."
      );
    } finally {
      setFileLoading(false);
    }
  };

  // Breadcrumb navigation
  const handleBreadcrumbClick = (index) => {
    if (index === -1) {
      setCurrentPath("");
    } else {
      const parts = currentPath.split("/");

      setCurrentPath(
        parts
          .slice(0, index + 1)
          .join("/")
      );
    }

    setSelectedFile(null);
    setFileContent("");
  };

  // Loading screen
  if (loading) {
    return (
      <div className="repository-page">
        <div className="repository-loading">
          Loading repository...
        </div>
      </div>
    );
  }

  return (
    <div className="repository-page">

      {/* Header */}
      <div className="repository-header">

        <div>
          <div className="repository-title-row">

            <span className="repository-icon">
              ◆
            </span>

            <h1>Repository</h1>

          </div>

          <p>
            Browse repository files and source code
          </p>
        </div>

        {/* Delete Button */}
        <button
          className="delete-repository-btn"
          onClick={handleDeleteRepository}
          disabled={deleting}
        >
          {deleting
            ? "Deleting..."
            : "Delete Repository"}
        </button>

      </div>

      {/* Breadcrumb */}
      <div className="repository-breadcrumb">

        <button
          className="back-button"
          onClick={() => navigate("/")}
        >
          ← Back
        </button>

        <div className="breadcrumb-path">

          <button
            className="breadcrumb-item root"
            onClick={() =>
              handleBreadcrumbClick(-1)
            }
          >
            Home
          </button>

          {currentPath &&
            currentPath
              .split("/")
              .map((part, index) => (
                <React.Fragment
                  key={`${part}-${index}`}
                >
                  <span className="breadcrumb-separator">
                    /
                  </span>

                  <button
                    className="breadcrumb-item"
                    onClick={() =>
                      handleBreadcrumbClick(
                        index
                      )
                    }
                  >
                    {part}
                  </button>
                </React.Fragment>
              ))}

        </div>
      </div>

      {/* Main Content */}
      <div className="repository-content">

        {/* File Explorer */}
        <div className="file-explorer">

          <div className="explorer-header">
            <span>Files</span>

            <span className="file-count">
              {currentItems.folders.length +
                currentItems.files.length}
            </span>
          </div>

          <div className="file-list">

            {/* Back folder */}
            {currentPath && (
              <div
                className="file-row folder-row"
                onClick={handleBack}
              >
                <span className="file-icon">
                  ↩️
                </span>

                <span className="file-name">
                  ..
                </span>
              </div>
            )}

            {/* Folders */}
            {currentItems.folders.map(
              (folder) => (
                <div
                  key={`folder-${folder}`}
                  className="file-row folder-row"
                  onClick={() =>
                    handleFolderClick(folder)
                  }
                >
                  <span className="file-icon">
                    📁
                  </span>

                  <span className="file-name">
                    {folder}
                  </span>
                </div>
              )
            )}

            {/* Files */}
            {currentItems.files.map(
              (file) => (
                <div
                  key={file.key}
                  className={`file-row ${
                    selectedFile === file.name
                      ? "selected-file"
                      : ""
                  }`}
                  onClick={() =>
                    handleFileClick(
                      file.name
                    )
                  }
                >
                  <span className="file-icon">
                    📄
                  </span>

                  <span className="file-name">
                    {file.name
                      .split("/")
                      .pop()}
                  </span>
                </div>
              )
            )}

            {/* Empty state */}
            {currentItems.folders.length === 0 &&
              currentItems.files.length === 0 && (
                <div className="empty-files">
                  No files found.
                </div>
              )}

          </div>
        </div>

        {/* Code Viewer */}
        <div className="code-viewer">

          {selectedFile ? (
            <>
              <div className="code-header">

                <span className="code-file-icon">
                  📄
                </span>

                <span>
                  {selectedFile}
                </span>

              </div>

              {fileLoading ? (
                <div className="code-loading">
                  Loading file...
                </div>
              ) : (
                <pre className="code-content">
                  {fileContent}
                </pre>
              )}

            </>
          ) : (
            <div className="code-empty">

              <div className="code-empty-icon">
                {"</>"}
              </div>

              <h3>Select a file</h3>

              <p>
                Choose a file from the explorer
                to view its source code.
              </p>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default RepositoryDetails;