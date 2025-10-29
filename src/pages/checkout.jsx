import { useState } from "react";
import styles from "./../assets/css/checkout.module.css";
import { useEffect } from "react";
function Checkout(){
    const [checkOut, setCheckOut] = useState({});
    const loadCheckOut = async () =>{
        const url = "/checkoutapi.json";
        const rs = await fetch(url);
        const data = await rs.json();
        setCheckOut(data);
    }
    useEffect(()=>{
        loadCheckOut();
    }, [])
    return(
        <>
            <section className={styles.page_title}>
                <h1>Checkout</h1>
                <div className={styles.arrow}>&#x25BC;</div>
            </section>

            <section className={styles.page_subtitle}>
                <p>Returning customer? <a href="">Click here to login</a></p>
                <p>Have a coupon? <a href="">Click here to enter your code</a></p>
            </section>

            <section className={styles.steps}>
                <div className={`${styles.step} ${styles.active}`}><span className={styles.num}>1</span> Shopping Cart</div>
                <div className={`${styles.step} ${styles.active}`}><span className={styles.num}>2</span> Payment & Delivery Options</div>
                <div className={`${styles.step}`}><span className={styles.num}>3</span> Order Received</div>
            </section>

            <main className={styles.checkout}>
                <div className={styles.billing}>
                    <h2>Billing details</h2>
                    <form>
                        <div className={styles.row}>
                            <div className={styles.field}>
                                <label>First name *</label>
                                <input type="text" />
                            </div>
                            <div className={styles.field}>
                                <label>Last name *</label>
                                <input type="text" />
                            </div>
                        </div>

                        <div className={styles.field}>
                            <label>Company name (optional)</label>
                            <input type="text" />
                        </div>

                        <div className={styles.field}>
                            <label>Country / Region *</label>
                            <select>
                                <option>United States (US)</option>
                            </select>
                        </div>

                        <div className={styles.field}>
                            <label>Street address *</label>
                            <input type="text" />
                        </div>

                        <div className={styles.field}>
                            <label>Town / City *</label>
                            <input type="text" />
                        </div>

                        <div className={styles.row}>
                            <div className={styles.field}>
                                <label>State *</label>
                                <select>
                                    <option>New York</option>
                                </select>
                            </div>
                            <div className={styles.field}>
                                <label>ZIP Code *</label>
                                <input type="text" />
                            </div>
                        </div>

                        <div className={styles.field}>
                            <label>Phone *</label>
                            <input type="text" />
                        </div>

                        <div className={styles.field}>
                            <label>Email address *</label>
                            <input type="email" />
                        </div>

                        <h3>Additional information</h3>
                        <div className={styles.field}>
                            <label>Order notes (optional)</label>
                            <textarea></textarea>
                        </div>
                    </form>
                </div>

                <aside className={styles.order_summary}>
                    <h2>Your order</h2>
                    <div className={styles.summary_box}>
                        <div className={styles.item}>
                            <span><span>{checkOut?.name}</span> × <span>{checkOut?.qty}</span></span>
                            <span>{checkOut?.price}</span>
                        </div>
                        <div className={styles.item}>
                            <span>Subtotal</span>
                            <span>${checkOut?.subtotal}</span>
                        </div>
                        <div className={`${styles.item} ${styles.total}`}>
                            <span>Total</span>
                            <span>${(checkOut?.price || 0) * (checkOut?.qty || 0)}</span>
                        </div>
                    </div>

                    <div className={styles.payment}>
                        <h3>Payment</h3>
                        <label><input type="radio" name="payment" /> Cash on delivery</label>
                        <label><input type="radio" name="payment" /> PayPal</label>
                        <button onClick={() => {window.location.href = "/detailedOrder"}} type="button" className={styles.btn}>Place order</button>
                    </div>
                </aside>
            </main>
        </>
    );
}

export default Checkout;