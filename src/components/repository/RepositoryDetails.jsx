import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./repository.css";

const RepositoryDetails = () => {
  const { id } = useParams();

  const [files, setFiles] = useState([]);
  const [currentPath, setCurrentPath] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileContent, setFileContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [fileLoading, setFileLoading] = useState(false);

const navigate = useNavigate();

  useEffect(() => {
    const fetchFiles = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `https://gitforge-backend-mt12.onrender.com/repo/${id}/files`
        );

        const data = await response.json();

        if (response.ok) {
          setFiles(data.files || []);
        }
      } catch (err) {
        console.error("Error fetching repository files:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFiles();
  }, [id]);

  const currentItems = useMemo(() => {
    const folders = new Set();
    const currentFiles = [];

    files.forEach((file) => {
      const filePath = file.name;

      if (currentPath && !filePath.startsWith(`${currentPath}/`)) {
        return;
      }

      const remainingPath = currentPath
        ? filePath.slice(currentPath.length + 1)
        : filePath;

      if (!remainingPath) return;

      const parts = remainingPath.split("/");

      if (parts.length > 1) {
        folders.add(parts[0]);
      } else {
        currentFiles.push(file);
      }
    });

    return {
      folders: Array.from(folders),
      files: currentFiles,
    };
  }, [files, currentPath]);

  const handleFolderClick = (folderName) => {
    const newPath = currentPath
      ? `${currentPath}/${folderName}`
      : folderName;

    setCurrentPath(newPath);
    setSelectedFile(null);
    setFileContent("");
  };

  const handleBack = () => {
    if (!currentPath) return;

    const parts = currentPath.split("/");
    parts.pop();

    setCurrentPath(parts.join("/"));
    setSelectedFile(null);
    setFileContent("");
  };

  const handleFileClick = async (filePath) => {
    try {
      setFileLoading(true);
      setSelectedFile(filePath);
      setFileContent("");

      const response = await fetch(
        `https://gitforge-backend-mt12.onrender.com/repo/${id}/file?path=${encodeURIComponent(
          filePath
        )}`
      );

      const data = await response.json();

      if (response.ok) {
        setFileContent(data.content);
      } else {
        setFileContent("Unable to load file.");
      }
    } catch (err) {
      console.error("Error fetching file:", err);
      setFileContent("Unable to load file.");
    } finally {
      setFileLoading(false);
    }
  };

  const handleBreadcrumbClick = (index) => {
    if (index === -1) {
      setCurrentPath("");
    } else {
      const parts = currentPath.split("/");
      setCurrentPath(parts.slice(0, index + 1).join("/"));
    }

    setSelectedFile(null);
    setFileContent("");
  };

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
            <span className="repository-icon">◆</span>
            <h1>Repository</h1>
          </div>

          <p>Browse repository files and source code</p>
        </div>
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

          <span
            className="breadcrumb-item root"
            onClick={() => handleBreadcrumbClick(-1)}
          >
            Home
          </span>

          {currentPath &&
            currentPath.split("/").map((part, index) => (
              <React.Fragment key={index}>
                <span className="breadcrumb-separator">/</span>

                <span
                  className="breadcrumb-item"
                  onClick={() => handleBreadcrumbClick(index)}
                >
                  {part}
                </span>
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

            {currentItems.folders.map((folder) => (
              <div
                key={`folder-${folder}`}
                className="file-row folder-row"
                onClick={() => handleFolderClick(folder)}
              >
                <span className="file-icon">📁</span>
                <span className="file-name">{folder}</span>
              </div>
            ))}

            {currentItems.files.map((file) => (
              <div
                key={file.key}
                className={`file-row ${
                  selectedFile === file.name
                    ? "selected-file"
                    : ""
                }`}
                onClick={() => handleFileClick(file.name)}
              >
                <span className="file-icon">📄</span>

                <span className="file-name">
                  {file.name.split("/").pop()}
                </span>
              </div>
            ))}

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
                <span className="code-file-icon">📄</span>
                <span>{selectedFile}</span>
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
              <div className="code-empty-icon">{"</>"}</div>

              <h3>Select a file</h3>

              <p>
                Choose a file from the explorer to view its
                source code.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default RepositoryDetails;