// FILE: src/components/MobileNavbar.jsx
import "./MobileNavbar.css";
import iconLogo from "../assets/logo/logo-full.png";

export default function MobileNavbar() {
  return (
    <div className="mobile-navbar">
      <img src={iconLogo} alt="Murekk" className="mobile-logo" />
    </div>
  );
}
