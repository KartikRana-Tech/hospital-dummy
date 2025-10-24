"use client";
import React, { useState } from "react";
import styles from "./Medicine.module.scss";
import Image from "next/image";
import { IoIosHeart } from "react-icons/io";
import { BsCart4 } from "react-icons/bs";
import { FaEye } from "react-icons/fa";
import useCartStore from "../../Zustand/Zustand";
import toast from "react-hot-toast";
import { usePathname } from "next/navigation";
import Link from "next/link";

const MedicineDetail = () => {
  const pathName = usePathname();

  const increase = useCartStore((state) => state.increase);
  const decrease = useCartStore((state) => state.decrease);
  const cart = useCartStore((state) => state.cart);
  const addToCart = useCartStore((state) => state.addToCart);
  const popular = [
    {
      image: "/Images/mask.jpg",
      name: "Face masks",
      price: "16",
      stars: "★★★★☆",
      id: 24,
    },
    {
      image: "/Images/dettol.jpg",
      name: "Dettol handwash",
      price: "30",
      stars: "★★★★☆",
      id: 25,
    },
    {
      image: "/Images/herbal.jpg",
      name: "Herbal care product",
      price: "80",
      stars: "★★☆☆☆",
      id: 26,
    },
    {
      image: "/Images/medicalscissor.jpg",
      name: "Medical equipment",
      price: "40",
      stars: "★★☆☆☆",
      id: 27,
    },
  ];
  return (
    <>
      <section className={`${styles.parent_head}   `}>
        <h3>Plastic Medicine Box</h3>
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
            className={pathName === "/pharmacy/medicine" ? styles.active : ""}
            href="/pharmacy/medicine"
          >
            MEDICINE DETAIL
          </Link>
        </h5>
      </section>

      <section className={`${styles.sectionTwo} container `}>
        <div className={`${styles.outter_lay} cmargin `}>
          <div className={styles.product_container}>
            <div className={styles.productImage}>
              <Image
                src="/Images/productDetails.jpg"
                height={540}
                width={450}
                alt="loading.."
              />
            </div>

            <div className={styles.parent_bio}>
              <div className={styles.content}>
                <h4>Plastic Medicine Box</h4>
                <h5>$21.00</h5>
                <h6>
                  ★ ★ ★ ★ ★ <span className={styles.rating}>(20 Ratings)</span>
                </h6>

                <h5 className={styles.h5overview}>Overview:</h5>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero
                  exercitationem, unde molestiae sint quae inventore atque
                  minima natus fugiat nihil quisquam voluptates ea omnis. Modi
                  laborum soluta tempore unde accusantium.
                </p>
                <div className={styles.qty_btns}>
                  Quantity: <button>-</button>
                  <button className={styles.total}>0</button>
                  <button>+</button>
                </div>
                <div className={styles.cart_opt}>
                  <button>Shop Now</button>
                  <button className={styles.addToCart}> Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={`${styles.sectionThree} container `}>
        <div className={`${styles.popular_parent} cmargin `}>
          <div className={styles.shop_container}>
            <h5>Most Viewed Products</h5>
            <div className={styles.card_hold}>
              {popular?.map((item, index) => (
                <div key={index} className={styles.card_outter}>
                  <div className={styles.shop_icons}>
                    <div className={styles.icons_div}>
                      <span className={styles.Like}>
                        <IoIosHeart />
                      </span>
                      <span className={styles.eye}>
                        <FaEye />
                      </span>
                      <span
                        onClick={() => {
                          addToCart(item);
                          toast.success(`${item.name} added to cart`);
                        }}
                        className={styles.cart}
                      >
                        <BsCart4 />
                      </span>
                    </div>
                  </div>
                  <div className={styles.qty_text}>
                    <div className={styles.qty_div}>
                      <button onClick={() => increase(item.id)}>+</button>
                      <p>
                        {cart.find((product) => product.id === item.id)
                          ?.quantity || 0}
                      </p>
                      <button onClick={() => decrease(item.id)}>-</button>
                    </div>
                  </div>
                  <Image
                    src={item.image}
                    height={310}
                    width={260}
                    alt="loading.."
                  />

                  <div className={styles.item_bio}>
                    <span className={styles.name}>{item.name}</span>

                    <div className={styles.rating_price}>
                      <p>${item.price}</p>
                      <span className={styles.rating}>{item.stars}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MedicineDetail;
