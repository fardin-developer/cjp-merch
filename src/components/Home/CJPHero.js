import React from "react";
import { Button } from "antd";
import CampaignIcon from "@mui/icons-material/Campaign";
import GroupsIcon from "@mui/icons-material/Groups";
import ShieldIcon from "@mui/icons-material/Shield";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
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
            CJP New Gen G Movement
          </div>

          <div className="hero-tagline">
            <span className="tagline-text">COCKROACH JANTA PARTY</span>
            <span className="movement-text">Official movement merch</span>
          </div>

          <h1 className="hero-title">Stronger, Together.</h1>
          <h2 className="hero-subtitle">
            <span className="strong-text">Wear the new generation.</span>
          </h2>

          <p className="hero-description">
            Statement t-shirts for the CJP New Gen G Movement, built around unity,
            resilience, and progress.
          </p>

          <div className="hero-values">
            <div className="value-card">
              <GroupsIcon className="value-icon" />
              <span className="value-name">UNITY</span>
            </div>
            <div className="value-card">
              <ShieldIcon className="value-icon" />
              <span className="value-name">RESILIENCE</span>
            </div>
            <div className="value-card">
              <TrendingUpIcon className="value-icon" />
              <span className="value-name">PROGRESS</span>
            </div>
          </div>

          <div className="hero-cta">
            <Button
              type="primary"
              size="large"
              className="cjp-button-primary"
              onClick={handleShopNow}
            >
              <ShoppingBagIcon sx={{ fontSize: 18 }} />
              SHOP T-SHIRTS
            </Button>
            <Button size="large" className="cjp-button-secondary" onClick={handleJoinMovement}>
              <CampaignIcon sx={{ fontSize: 18 }} />
              JOIN THE MOVEMENT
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

      <div className="movement-info">
        <div className="info-card">
          <h3>BE HEARD</h3>
          <p>Bold apparel for people who want the movement to be visible.</p>
        </div>
        <div className="info-card">
          <h3>BE UNITED</h3>
          <p>Clean t-shirt drops designed around CJP colors and symbols.</p>
        </div>
        <div className="info-card">
          <h3>BE THE CHANGE</h3>
          <p>Shop the collection and carry the message into the street.</p>
        </div>
      </div>

      <div className="membership-banner">
        <h2>ONE MOVEMENT. ONE VOICE.</h2>
        <p>New Gen G t-shirts made for CJP supporters.</p>
        <Button type="primary" size="large" className="membership-btn" onClick={handleShopNow}>
          SHOP NOW
        </Button>
      </div>
    </div>
  );
};

export default CJPHero;
