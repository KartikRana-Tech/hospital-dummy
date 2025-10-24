"use client";
import React from "react";
import styles from "./Cart.module.scss";
import Image from "next/image";
import useCartStore from "../../Zustand/Zustand";

import Link from "next/link";
import { usePathname } from "next/navigation";
const Cart = () => {
  const pathName = usePathname();
  const cart = useCartStore((state) => state.cart);
  const increase = useCartStore((state) => state.increase);
  const decrease = useCartStore((state) => state.decrease);
  const subtotal = useCartStore((state) => state.total());
  const grandTotal = subtotal;
  return (
    <>
      <section className={`${styles.parent_head}   `}>
        <h3>Shop Cart</h3>
        <p>
          Great doctor if you need your family member to get effective immediate
          assistance,
          <br />
          emrgency treatment
        </p>
        <h5>
          <Link className={pathName === "/" ? styles.active : ""} href="/">
            DOCTRIS
          </Link>
          {">"}
          <Link
            className={pathName === "/pharmacy/pharmshop" ? styles.active : ""}
            href="/pharmacy/pharmShop"
          >
            PHARMACY
          </Link>
          {">"}
          <Link
            className={pathName === "/pharmacy/cart" ? styles.active : ""}
            href="/pharmacy/cart"
          >
            SHOP CART
          </Link>
        </h5>
      </section>
      <section className={`${styles.cart_parent} container  `}>
        <div className={`${styles.cart_items} cmargin `}>
          {cart.length === 0 ? (
            <h1 >Cart is empty ! </h1>
          ) : (
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Total </th>
                </tr>
              </thead>

              <tbody>
                {cart?.map((item, index) => (
                  <tr key={index}>
                    <td></td>
                    <td>
                      <div className={styles.product_img}>
                        <Image
                          src={item.image}
                          alt="loading."
                          height={78}
                          width={65}
                        />
                        <h6>{item.name}</h6>
                      </div>
                    </td>
                    <td>{item.price}</td>
                    <td>
                      <div className={styles.quantity}>
                        <button onClick={() => decrease(item.id)}>-</button>
                        <p className={styles.qty_btn}>
                          {cart.find((product) => product.id === item.id)
                            .quantity || 0}
                        </p>
                        <button onClick={() => increase(item.id)}>+</button>
                      </div>
                    </td>
                    <td>${(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <div className={styles.final_content}>
            <div className={styles.btns}>
              <button>Shop More</button>
              <button className={styles.update}>Update Cart</button>
            </div>
            <div className={styles.subtotal_div}>
              <table>
                <tbody>
                  <tr>
                    <td>
                      <h6>Subtotal</h6>
                    </td>
                    <td className={styles.price_text}>
                      ${grandTotal.toFixed(2)}
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <h6>Taxes</h6>
                    </td>
                    <td className={styles.price_text}>$-</td>
                  </tr>
                  <tr>
                    <td>
                      <h6>Total</h6>
                    </td>
                    <td className={styles.price_text}>
                      ${grandTotal.toFixed(2)}
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className={styles.proceed_btn}>
                <button>Proceed to checkout</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Cart;
