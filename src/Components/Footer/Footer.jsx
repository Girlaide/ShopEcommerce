import React from "react";
import { FaFacebook } from "react-icons/fa";
import { BsInstagram, BsTwitter } from "react-icons/bs";
import "./Footer.css";

export const Footer = () => {
  return (
    <div>
      <div className="footer">
        <div className="footer_content">
          <div className="name">
            <h2>ShopX</h2>
          </div>
          <div className="footer_socials">
            <FaFacebook className="footer_icon" />
            <BsInstagram className="footer_icon" />
            <BsTwitter className="footer_icon" />
          </div>
        </div>
        <div className="copy">
          <p>Copyrigt @ ShopX 2025. All rights reserved</p>
        </div>
      </div>
    </div>
  );
};
