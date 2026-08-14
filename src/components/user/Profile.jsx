import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./profile.css";
import Navbar from "../Navbar";
import { UnderlineNav } from "@primer/react";
import { BookIcon, RepoIcon } from "@primer/octicons-react";
import HeatMapProfile from "./HeatMap";
import { useAuth } from "../../authContext";

const Profile = () => {
  const navigate = useNavigate();

  const [userDetails, setUserDetails] = useState({
    username: "username",
  });

  const { setCurrentUser } = useAuth();

  useEffect(() => {
    const fetchUserDetails = async () => {
      const userId = localStorage.getItem("userId");

      if (userId) {
        try {
          const response = await axios.get(
            `https://gitforge-backend-mt12.onrender.com/userProfile/${userId}`
          );

          setUserDetails(response.data);
        } catch (err) {
          console.error("Cannot fetch user details: ", err);
        }
      }
    };

    fetchUserDetails();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");

    setCurrentUser(null);

    navigate("/auth");
  };

  return (
    <>
      <Navbar />

      {/* Profile Navigation */}
      <div className="profile-navigation ">
        <UnderlineNav aria-label="Profile navigation">

          <UnderlineNav.Item
            aria-current="page"
            icon={BookIcon}
            onClick={() => navigate("/profile")}
            sx={{
              backgroundColor: "transparent",
              color: "white",
              "&:hover": {
                textDecoration: "underline",
                color: "white",
              },
            }}
          >
            Overview
          </UnderlineNav.Item>

          <UnderlineNav.Item
            icon={RepoIcon}
            onClick={() => navigate("/")}
            sx={{
              backgroundColor: "transparent",
              color: "white",
              "&:hover": {
                textDecoration: "underline",
                color: "white",
              },
            }}
          >
            Repositories
          </UnderlineNav.Item>

        </UnderlineNav>
      </div>

      {/* Profile Page */}
      <main className="profile-page-wrapper">

        {/* Profile Card */}
        <section className="user-profile-section">

          <div className="profile-image">
            {userDetails.username
              ? userDetails.username.charAt(0).toUpperCase()
              : "U"}
          </div>

          <div className="name">
            <h3>{userDetails.username}</h3>
          </div>

          <p className="profile-subtitle">
            Developer
          </p>

          <button className="follow-btn">
            Follow
          </button>

          <div className="follower">
            <span>
              <strong>10</strong> followers
            </span>

            <span>
              <strong>3</strong> following
            </span>
          </div>

          <div className="profile-divider"></div>

          <div className="profile-info">
            <div>
              <span className="info-icon">◆</span>
              <span>GitForge Developer</span>
            </div>

            <div>
              <span className="info-icon">⌘</span>
              <span>Open Source</span>
            </div>
          </div>

          <button
            className="profile-logout"
            onClick={handleLogout}
          >
            Logout
          </button>

        </section>

        {/* Contribution Area */}
        <section className="heat-map-section">

          <div className="heatmap-header">
            <div>
              <h2>Contribution activity</h2>

              <p>
                Your activity and contributions on GitForge
              </p>
            </div>

            <span className="activity-badge">
              Activity
            </span>
          </div>

          <div className="heatmap-divider"></div>

          <div className="heat-map-container">
            <HeatMapProfile />
          </div>

        </section>

      </main>
    </>
  );
};

export default Profile;