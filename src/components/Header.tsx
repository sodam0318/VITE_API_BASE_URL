import { NavLink } from "react-router-dom";

import logoFull from "../assets/unwash-logo-full.png";

import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <NavLink to="/" className="header-logo">
          <img
            src={logoFull}
            alt="UnWash"
          />
        </NavLink>

        <nav className="header-nav">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "header-nav-link active"
                : "header-nav-link"
            }
          >
            기업 검색
          </NavLink>

          <NavLink
            to="/ranking"
            className={({ isActive }) =>
              isActive
                ? "header-nav-link active"
                : "header-nav-link"
            }
          >
            랭킹
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;