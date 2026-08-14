import React, { useState, useEffect } from "react";
import "./dashboard.css";
import Navbar from "../Navbar.jsx";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [repositories, setRepositories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestedRepositories, setSuggestedRepositories] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    const fetchRepositories = async () => {
      try {
        const response = await fetch(
          `https://gitforge-backend-mt12.onrender.com/repo/user/${userId}`
        );

        const data = await response.json();

        console.log("User repositories:", data);

        if (response.ok) {
          setRepositories(data.repositories || []);
        } else {
          console.error("Repository error:", data);
          setRepositories([]);
        }
      } catch (err) {
        console.error("Error while fetching repositories:", err);
        setRepositories([]);
      }
    };

    const fetchSuggestedRepositories = async () => {
      try {
        const response = await fetch(
          "https://gitforge-backend-mt12.onrender.com/repo/all"
        );

        const data = await response.json();

        console.log("Suggested repositories:", data);

        if (response.ok) {
          setSuggestedRepositories(data || []);
        } else {
          setSuggestedRepositories([]);
        }
      } catch (err) {
        console.error("Error while fetching repositories:", err);
        setSuggestedRepositories([]);
      }
    };

    fetchRepositories();
    fetchSuggestedRepositories();
  }, []);

  useEffect(() => {
    if (searchQuery === "") {
      setSearchResults(repositories);
    } else {
      const filteredRepo = repositories.filter((repo) =>
        repo.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

      setSearchResults(filteredRepo);
    }
  }, [searchQuery, repositories]);

  const openRepository = (repoId) => {
    navigate(`/repo/${repoId}`);
  };

  return (
    <>
      <Navbar />

      <section id="dashboard">

        {/* Suggested Repositories */}
        <aside>
          <h3>Suggested Repositories</h3>

          {suggestedRepositories.map((repo) => {
            return (
              <div key={repo._id}>
                <h4
                  onClick={() => openRepository(repo._id)}
                  style={{
                    cursor: "pointer",
                  }}
                >
                  {repo.name}
                </h4>

                <h4>{repo.description}</h4>
              </div>
            );
          })}
        </aside>

        {/* Your Repositories */}
        <main>
          <h2>Your Repositories</h2>

          <div id="search">
            <input
              type="text"
              value={searchQuery}
              placeholder="Search..."
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {searchResults.map((repo) => {
            return (
              <div key={repo._id}>

                <h4
                  onClick={() => openRepository(repo._id)}
                  style={{
                    cursor: "pointer",
                  }}
                >
                  {repo.name}
                </h4>

                <h4>{repo.description}</h4>

              </div>
            );
          })}
        </main>

        {/* Upcoming Events */}
        <aside>
          <h3>Upcoming Events</h3>

          <ul>
            <li>
              <p>Tech Conference - Dec 15</p>
            </li>

            <li>
              <p>Developer Meetup - Dec 25</p>
            </li>

            <li>
              <p>React Summit - Jan 5</p>
            </li>
          </ul>
        </aside>

      </section>
    </>
  );
};

export default Dashboard;