import { Link, useLocation } from "react-router-dom";
import styles from "./../assets/css/header.module.css";

function Header() {
  const location = useLocation();

  // Xác định className tùy theo pathname
  const headerClass =
    location.pathname === "/" || location.pathname === "/home" || location.pathname === "/product"
      ? styles.header1
      : styles.header;

  return (
    <header className={headerClass}>
      <div className={styles.logo}>
        <img
          src="https://blacks.themerex.net/wp-content/uploads/2025/01/logo-retina.png"
          alt="logo"
        />
      </div>

      <nav className={styles.nav}>
        <Link to={"/"}>Home</Link>
        <Link to={"/pages"}>Pages</Link>
        <Link to={"/blog"}>Blog</Link>
        <Link to={"/product"}>Shop</Link>
        <Link to={"/contact"}>Contact Us</Link>
      </nav>

      <div className={styles.nav_left}>
        <a href="#">
          <i className="fa-solid fa-magnifying-glass"></i>
        </a>
        <a href="#">
          <i className="fa-solid fa-th"></i>
        </a>
      </div>
    </header>
  );
}

export default Header;
