import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const getLinkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " active" : "");

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <div className="nav-brand">
          <div className="logo-circle">MA</div>
          <div className="nav-brand-text">
            <span className="nav-title">Mohammad Academy</span>
            <span className="nav-subtitle">أكاديمية كرة قدم احترافية</span>
          </div>
        </div>

        <nav className="nav-links">
          <NavLink to="/" className={getLinkClass}>
            الرئيسية
          </NavLink>
          <NavLink to="/about" className={getLinkClass}>
            عن الأكاديمية
          </NavLink>
          <NavLink to="/programs" className={getLinkClass}>
            البرامج التدريبية
          </NavLink>
          <NavLink to="/contact" className={getLinkClass}>
            تواصل معنا
          </NavLink>
          <NavLink to="/admin" className={getLinkClass}>
            لوحة الإدارة
          </NavLink>
        </nav>

        <div className="nav-cta">
          <span style={{ fontSize: "0.8rem", color: "#9ca3af" }}>
            {location.pathname === "/contact"
              ? "جاهز للتسجيل الآن"
              : "احجز مكانك الآن"}
          </span>
          <NavLink to="/contact" className="btn btn-primary">
            حجز تجربة مجانية
          </NavLink>

          <button
            className="nav-toggle"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="فتح القائمة"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="container nav-menu-open">
          <NavLink
            to="/"
            className={getLinkClass}
            onClick={() => setOpen(false)}
          >
            الرئيسية
          </NavLink>
          <NavLink
            to="/about"
            className={getLinkClass}
            onClick={() => setOpen(false)}
          >
            عن الأكاديمية
          </NavLink>
          <NavLink
            to="/programs"
            className={getLinkClass}
            onClick={() => setOpen(false)}
          >
            البرامج التدريبية
          </NavLink>
          <NavLink
            to="/contact"
            className={getLinkClass}
            onClick={() => setOpen(false)}
          >
            تواصل معنا
          </NavLink>
          <NavLink
            to="/admin"
            className={getLinkClass}
            onClick={() => setOpen(false)}
          >
            لوحة الإدارة
          </NavLink>
        </div>
      )}
    </header>
  );
}
