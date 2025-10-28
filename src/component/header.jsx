import { Link } from "react-router-dom";
import styles from "./../assets/css/header.module.css";
function Header(){
    return(
        <header className={styles.header}>
            <div className={styles.logo}>B<span>Blacks</span></div>
            <nav className={styles.nav}>
                <Link to={"/"}>Home</Link>
                <Link to={"/pages"}>Pages</Link>
                <Link to={"/blog"}>Blog</Link>
                <Link to={"/shop"}>Shop</Link>
                <Link to={"/contact"}>Contact Us</Link>
            </nav>
            <div className={styles.nav_left}>
                <a href=""><i className="fa-solid fa-magnifying-glass"></i></a>
                <a href=""><i className="fa-solid fa-th"></i></a>
            </div>
        </header>
    );
}
export default Header