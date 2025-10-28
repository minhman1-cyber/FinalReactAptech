import styles from "./../assets/css/footer.module.css";
function Footer(){
    return(
        <>
            <footer className={styles.footer}>
                <div className={styles.footer_container}>
                    <div className={styles.footer_col}>
                        <h4>Working Hours</h4>
                        <p>Mon–Fri: 9 AM – 6 PM<br/>Saturday: 9 AM – 4 PM<br/>Sunday: Closed</p>
                    </div>
                    <div className={styles.footer_col}>
                        <h4>Office</h4>
                        <p>Germany<br/>785 15th Street, Office 478<br/>Berlin, De 81566</p>
                        <p>info@email.com<br/>+1 800 845 25 65</p>
                    </div>
                    <div className={styles.footer_col}>
                        <h4>Links</h4>
                        <a href="#">Home</a>
                        <a href="#">Membership</a>
                        <a href="#">About Us</a>
                        <a href="#">Features</a>
                        <a href="#">Contact Us</a>
                    </div>
                    <div className={styles.footer_col}>
                        <h4>Get in Touch</h4>
                        <div className={styles.socials}>
                            <a href="#">f</a>
                            <a href="#">x</a>
                            <a href="#">in</a>
                        </div>
                    </div>
                </div>
            </footer>
            <div className={styles.copyright}>
                <p>ThemeRex © 2025. All Rights Reserved.</p>
            </div>
        </>
    );
}
export default Footer;