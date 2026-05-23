import React from "react";
import "./Text.css";

const Text = () => {
  return (
    <>
      <div className="container text-container border shadow p-3 pt-4 bg-white">
        <h3 className="mb-4" style={{ padding: "0 12px" }}>
          About Us
        </h3>
        <p className="text-muted container">
          Welcome to CJP Store, a merchandise space for CJP t-shirts
          and supporter gear.
          <hr className="m-0 my-2" />
        </p>
        <p className="text-muted container">
          This website is focused on merchandise only. The CJP joining
          and movement website is separate and available at{" "}
          <a href="https://www.joincjp.in/" target="_blank" rel="noreferrer">
            joincjp.in
          </a>.
          <hr className="m-0 my-2" />
          Our goal is to make it easy for supporters to browse, order, and wear
          CJP merchandise with confidence.
          <hr className="m-0 my-2" />
          Browse the collection, pick your size, and place your order securely.
        </p>
      </div>

      <div className="container text-container border shadow p-3 pt-4 mt-4 bg-white">
        <h3 className="mb-4" style={{ padding: "0 12px" }}>
          Our Mission
        </h3>
        <p className="text-muted container">
          Our mission is to provide simple, good-quality CJP merchandise that
          supporters can wear comfortably in everyday life.
        </p>
        <hr className="m-0 my-2" />
        <p className="text-muted container">
          We keep this store focused on products, order support, and a smooth
          shopping experience.
        </p>
      </div>

      <div className="container text-container border shadow p-3 pt-4 mt-4 bg-white">
        <h3 className="mb-4" style={{ padding: "0 12px" }}>
          Why Choose Us?
        </h3>
        <div className="container">
          <p>
            <strong>Curated Selection: </strong>
            <span className="text-muted">
              We keep the collection focused on CJP movement merchandise.
            </span>
          </p>
          <p>
            <strong>Comfortable Apparel: </strong>
            <span className="text-muted">
              Our t-shirts are selected for everyday comfort and easy wear.
            </span>
          </p>
          <p>
            <strong>Premium Quality: </strong>
            <span className="text-muted">
              We aim to offer reliable products with clean prints and practical
              fit options.
            </span>
          </p>
          <p>
            <strong>Movement Store: </strong>
            <span className="text-muted">
              This merchandise site is separate from the joining movement site,
              so shopping stays clear and simple.
            </span>
          </p>
          <p>
            <strong>Secure Shopping: </strong>
            <span className="text-muted">
              Your safety and confidentiality are important to us. We employ
              secure measures to protect your personal information.
            </span>
          </p>
          <p>
            <strong>User-Friendly Interface: </strong>
            <span className="text-muted">
              Our platform is designed to make browsing and ordering easy.
            </span>
          </p>
          <p>
            <strong>Exceptional Customer Support: </strong>
            <span className="text-muted">
              Our dedicated customer support team is available to assist you
              with any questions, providing prompt and reliable help.
            </span>
          </p>
        </div>
      </div>

      <div className="container text-container border shadow p-3 pt-4 mt-4 bg-white">
        <h3 className="mb-4" style={{ padding: "0 12px" }}>
          Contact Us
        </h3>
        <p className="text-muted container">
          If you have any questions or need assistance, please don't hesitate to
          contact our friendly support team at{" "}
          <strong>hello@merch.joincjp.in</strong>.
        </p>
      </div>
    </>
  );
};

export default Text;
