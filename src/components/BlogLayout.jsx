import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import AskNewLifeButton from "./AskNewLifeButton";

export default function BlogLayout({ children }) {
  const navigate = useNavigate();

  // When nav items are clicked from a blog page, go to home and optionally
  // restore a section via ?section= query param (App.jsx reads it on mount).
  const setActiveSection = (section) => {
    if (section === "home") {
      navigate("/");
    } else {
      navigate(`/?section=${section}`);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header activeSection="blog" setActiveSection={setActiveSection} />
      <main>{children}</main>
      <Footer setActiveSection={setActiveSection} />
      <AskNewLifeButton />
    </div>
  );
}
