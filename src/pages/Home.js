import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CancelIcon from "@mui/icons-material/Cancel";
import Layout from "../components/Layout/Layout";
import CJPHero from "../components/Home/CJPHero";
import Products from "../components/Products";
import { authAPI } from "../lib/api";
import "./Home.css";

const Home = () => {
  const [image] = useState("");
  const [link] = useState("");
  const [display] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const getUserData = async () => {
    const token = localStorage.getItem("authToken") || localStorage.getItem("token");

    if (!token) {
      return;
    }

    try {
      const response = await authAPI.getUserInfo();

      if (!response.ok && (response.status === 401 || response.status === 403)) {
        localStorage.removeItem("token");
        localStorage.removeItem("authToken");
      }
    } catch (error) {
      // Silently handle auth refresh errors on the storefront.
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const affFromUrl = params.get("aff");

    if (affFromUrl) {
      localStorage.setItem("affiliateCode", affFromUrl);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      getUserData();
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <Layout>
      <div className="main-home-container">
        {showPopup && display === "yes" && (
          <div className="popup-container">
            <Link target="_blank" to={link}>
              <img src={`/${image}`} alt="popup-img" />
            </Link>
            <div>
              <CancelIcon
                onClick={() => setShowPopup(!showPopup)}
                className="icon"
              />
            </div>
          </div>
        )}

        <CJPHero />
        <Products />
      </div>
    </Layout>
  );
};

export default Home;
