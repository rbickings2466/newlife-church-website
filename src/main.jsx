import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "./context/AuthProvider.jsx";
import App from "./App.jsx";
import BlogLayout from "./components/BlogLayout.jsx";
import BlogPage from "./components/BlogPage.jsx";
import BlogPostPage from "./components/BlogPostPage.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
          <Route
            path="/blog"
            element={
              <BlogLayout>
                <BlogPage />
              </BlogLayout>
            }
          />
          <Route
            path="/blog/:slug"
            element={
              <BlogLayout>
                <BlogPostPage />
              </BlogLayout>
            }
          />
          <Route path="*" element={<App />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </HelmetProvider>
  </StrictMode>
);
