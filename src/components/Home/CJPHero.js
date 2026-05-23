import React from "react";
import { Button } from "antd";
import CampaignIcon from "@mui/icons-material/Campaign";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import "./CJPHero.css";

const CJPHero = () => {
  const handleShopNow = () => {
    document.querySelector(".ecom-products-container")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleJoinMovement = () => {
    window.location.href = "https://www.joincjp.in/";
  };

  return (
    <div className="cjp-hero-container">
      <div className="cjp-hero-banner">
        <div className="hero-content">
          <div className="cjp-brand-chip">
            <span className="brand-dot" />
            CJP Movement Merch
          </div>

          <div className="hero-tagline">
            <span className="tagline-text">CJP STORE</span>
            <span className="movement-text">T-shirts and merch</span>
          </div>

          <h1 className="hero-title">CJP Merchandise</h1>
          <h2 className="hero-subtitle">
            <span className="strong-text">Movement merch, ready to wear.</span>
          </h2>

          <p className="hero-description">
            Shop CJP t-shirts and supporter gear.
          </p>

          <div className="hero-cta">
            <Button
              type="primary"
              size="large"
              className="cjp-button-primary"
              onClick={handleShopNow}
            >
              <ShoppingBagIcon sx={{ fontSize: 18 }} />
              SHOP MERCH
            </Button>
            <Button size="large" className="cjp-button-secondary" onClick={handleJoinMovement}>
              <CampaignIcon sx={{ fontSize: 18 }} />
              JOIN MOVEMENT
            </Button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="movement-emblem">
            <div className="emblem-ring">
              <span>CJP</span>
              <small>NEW GEN G</small>
            </div>
          </div>
          <div className="shirt-preview" aria-hidden="true">
            <div className="shirt-body">
              <span>CJP</span>
              <small>STRONGER TOGETHER</small>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default CJPHero;
