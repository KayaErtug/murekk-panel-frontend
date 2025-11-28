// FILE: src/components/Sidebar.jsx
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

import {
  FiHome,
  FiSettings,
  FiMessageCircle,
  FiUpload,
  FiUser,
  FiDatabase,
} from "react-icons/fi";

// LOGOLAR
import fullLogo from "../assets/logo/logo-full.png";

// İKON için otomatik çözüm:
// Eğer senin PNG içinde "robot" kısmı ayrılmış değilse,
// bu kod yine çalışır ve sadece küçük boyutta tam logo gösterir.
// (Ayrı ikon dosyan yoksa sorun yok.)
const iconLogo = fullLogo;

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-inner">

        {/* DESKTOP: TAM LOGO — MOBIL: IKON */}
        <div className="sidebar-logo">
          <img src={fullLogo} className="logo-full" alt="Murekk APP" />
          <img src={iconLogo} className="logo-icon" alt="Murekk" />
        </div>

        {/* MENU */}
        <nav className="sidebar-menu">
          <NavLink to="/" className="sidebar-link">
            <FiHome /> <span>Dashboard</span>
          </NavLink>

          <NavLink to="/chatlogs" className="sidebar-link">
            <FiMessageCircle /> <span>Chat Logları</span>
          </NavLink>

          <NavLink to="/menu-upload" className="sidebar-link">
            <FiUpload /> <span>Menü Yükleme</span>
          </NavLink>

          <NavLink to="/chatbot-settings" className="sidebar-link">
            <FiSettings /> <span>Ayarlar</span>
          </NavLink>

          <NavLink to="/profile" className="sidebar-link">
            <FiUser /> <span>Profil</span>
          </NavLink>

          <NavLink to="/crm" className="sidebar-link">
            <FiDatabase /> <span>Müşteri CRM</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <p>⚡ Murekk Pro</p>
          <small>v1.0.0</small>
        </div>
      </div>
    </aside>
  );
}
