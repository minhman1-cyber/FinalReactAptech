import styles from "./../assets/css/detailedorder.module.css";
function DetailedOrder(){
    return(
        <>
            <section className={styles.page_title}>
                <h1>Checkout</h1>
                <div className={styles.arrow}>&#x25BC;</div>
            </section>

            <section className={styles.steps}>
                <div className={`${styles.step} ${styles.active}`}><span className={styles.num}>1</span> Shopping Cart</div>
                <div className={`${styles.step} ${styles.active}`}><span className={styles.num}>2</span> Payment & Delivery Options</div>
                <div className={`${styles.step}`}><span className={styles.num}>3</span> Order Received</div>
            </section>

            <section className={styles.order_summary}>
                <p className={styles.thankyou}>Thank you. Your order has been received.</p>

                <div className={styles.order_info}>
                <div>
                    <small>ORDER NUMBER</small>
                    79094
                </div>
                <div>
                    <small>DATE</small>
                    Oct 19, 2025
                </div>
                <div>
                    <small>TOTAL</small>
                    $42.00
                </div>
                <div>
                    <small>PAYMENT METHOD</small>
                    Cash on delivery
                </div>
                </div>

                <div className={styles.order_details}>
                <p>Pay with cash upon delivery.</p>
                <h3>Order details</h3>
                <table className={styles.details_table}>
                    <tr>
                    <td>Wild Wicked Things × 2</td>
                    <td>$42.00</td>
                    </tr>
                    <tr>
                    <td>Subtotal:</td>
                    <td>$42.00</td>
                    </tr>
                    <tr>
                    <td>Payment method:</td>
                    <td>Cash on delivery</td>
                    </tr>
                    <tr>
                    <td><strong>Total</strong></td>
                    <td><strong>$42.00</strong></td>
                    </tr>
                </table>
                </div>
            </section>
        </>
    );
}
export default DetailedOrder;