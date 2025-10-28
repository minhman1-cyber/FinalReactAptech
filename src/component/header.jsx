import styles from "./../assets/css/header.module.css";
function Header(){
    return(
        <header className={styles.header}>
            <div className={styles.logo}>B<span>Blacks</span></div>
            <nav className={styles.nav}>
                <a>Home</a>
                <a >Pages</a>
                <a >Blog</a>
                <a className="active">Shop</a>
                <a >Contact Us</a>
            </nav>
            <div className={styles.nav_left}>
                <a href=""><i className="fa-solid fa-magnifying-glass"></i></a>
                <a href=""><i className="fa-solid fa-th"></i></a>
            </div>
        </header>
    );
}
export default Header