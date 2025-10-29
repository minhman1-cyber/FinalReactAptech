import { useState } from "react";
import styles from "./../assets/css/cart.module.css";
import { useEffect } from "react";

function Cart(){
    const [cart, setCart] = useState([]);
    const getCart = async () =>{
        const url = "/cartapi.json";
        const rs = await fetch(url);
        const data = await rs.json();
        setCart(data.data);
    }

    useEffect(()=>{
        getCart();
    }, [])

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    return(
        <>
            <section className={styles.page_title}>
                <h1>Checkout</h1>
                <div className={styles.arrow}>&#x25BC;</div>
            </section>
            
            <section className={styles.steps}>
                <div className={`${styles.step} ${styles.active}`}><span className={styles.num}>1</span> Shopping Cart</div>
                <div className={`${styles.step} ${styles.active}`}><span className={styles.num}>2</span> Payment & Delivery Options</div>
                <div className={`${styles.step} ${styles.active}`}><span className={styles.num}>3</span> Order Received</div>
            </section>
            <section className="tm_cart-section">
                <div className="tm_cart-container">
                <table className="tm_cart-table">
                    <thead>
                    <tr>
                        <th style={{textAlign:'left'}}>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                        <th>Remove</th>
                    </tr>
                    </thead>
                    <tbody>
                    {cart.map((item)=>(
                        <tr>
                            <td className="tm_product">
                            <img src={item.image} alt={item.name}/>
                            <span>{item.name}</span>
                            </td>
                            <td>${item.price.toFixed(2)}</td>
                            <td>
                            <div className="tm_quantity-control">
                                <button>-</button>
                                <input type="text" value={item.qty}/>
                                <button>+</button>
                            </div>
                            </td>
                            <td>${(item.price * item.qty).toFixed(2)}</td>
                            <td><button className="tm_remove-btn">×</button></td>
                        </tr>
                    ))}
                    </tbody>
                </table>

                <div className="tm_cart-actions">
                    <div className="tm_coupon">
                    <input type="text" placeholder="Coupon Code"/>
                    <button>Apply Coupon</button>
                    </div>
                    <div className="tm_buttons">
                    <button className="tm_continue">Continue Shopping</button>
                    <button className="tm_update" disabled>Update Cart</button>
                    </div>
                </div>  

                <div className="tm_cart-totals">
                    <h3>Cart totals</h3>
                    <table>
                    <tr>
                        <td>Subtotal</td>
                        <td>${subtotal.toFixed(2)}</td>
                    </tr>
                    <tr>
                        <td>Total</td>
                        <td>${subtotal.toFixed(2)}</td>
                    </tr>
                    </table>
                    <button onClick={() => {window.location.href = "/checkOut"}} className="tm_checkout-btn">Proceed to checkout</button>
                </div>
                </div>
            </section>
        </>
    );
}
export default Cart;