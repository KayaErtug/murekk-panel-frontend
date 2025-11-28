// FILE: src/App.jsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UIProvider } from "./context/UIContext";

import "./App.css";

import Sidebar from "./components/Sidebar";
import MobileNavbar from "./components/MobileNavbar";

import Dashboard from "./pages/Dashboard";
import ChatbotSettings from "./pages/ChatbotSettings";
import ChatLogs from "./pages/ChatLogs";
import MenuUpload from "./pages/MenuUpload";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import CRM from "./pages/CRM";

// === ORTAK LAYOUT ===
function Layout({ children }) {
  return (
    <>
      <MobileNavbar />

      <div className="app-container">
        <Sidebar />
        <div className="page-content">{children}</div>
      </div>
    </>
  );
}

// === UYGULAMA ===
export default function App() {
  return (
    <UIProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/" element={<Layout><Dashboard /></Layout>} />

          <Route
            path="/chatbot-settings"
            element={
              <Layout>
                <ChatbotSettings />
              </Layout>
            }
          />

          <Route
            path="/chatlogs"
            element={
              <Layout>
                <ChatLogs />
              </Layout>
            }
          />

          <Route
            path="/menu-upload"
            element={
              <Layout>
                <MenuUpload />
              </Layout>
            }
          />

          <Route
            path="/profile"
            element={
              <Layout>
                <Profile />
              </Layout>
            }
          />

          <Route
            path="/crm"
            element={
              <Layout>
                <CRM />
              </Layout>
            }
          />
        </Routes>
      </BrowserRouter>
    </UIProvider>
  );
}
