"use client";
import React, { useState } from "react";
import styles from "./Shop.module.scss";
import { BsCart4 } from "react-icons/bs";
import Image from "next/image";
import { IoIosHeart } from "react-icons/io";
import { FaEye } from "react-icons/fa";
import useCartStore from "../../Zustand/Zustand";
import toast from "react-hot-toast";

const Shop = () => {
  const increase = useCartStore((state) => state.increase);
  const decrease = useCartStore((state) => state.decrease);
  const addToCart = useCartStore((state) => state.addToCart);
  const cart = useCartStore((state) => state.cart);
  const product = [
    {
      image: "/Images/cardproduct1.jpg",
      name: "Thermometer",
      price: 16,
      id: 1,
      stars: "★★★★☆",
    },
    {
      image: "/Images/cardproduct2.jpg",
      name: "Stethoscope",
      price: 29,
      stars: "★★☆☆☆",
      id: 2,
    },
    {
      id: 3,
      image: "/Images/cardproduct3.jpg",
      name: "Pulse oximeter",
      price: 10,
      stars: "★★★★★",
    },
    {
      id: 4,

      image: "/Images/cardproduct4.jpg",
      name: "Pregablin pills",
      price: 500,
      stars: "★★☆☆☆",
    },
    {
      id: 5,

      image: "/Images/cardproduct5.jpg",
      name: "Smokill smoking habit ",
      price: 95,
      stars: "★★★★☆",
    },
    {
      id: 6,

      image: "/Images/cardproduct6.jpg",
      name: " Sanitizer",
      price: 25,
      stars: "★★☆☆☆",
    },
    {
      id: 7,

      image: "/Images/cardproduct7.jpg",
      name: " Nicotex",
      price: 75,
      stars: "★★☆☆☆",
    },
    {
      id: 8,
      image: "/Images/cardproduct8.jpg",
      name: " Medigrip",
      price: 54,
      stars: "★★★★☆",
    },
  ];

  const popular = [
    {
      id: 9,

      image: "/Images/mask.jpg",
      name: "Face masks",
      price: 16,
      stars: "★★★★☆",
    },
    {
      image: "/Images/dettol.jpg",
      name: "Dettol handwash",
      price: 30,
      stars: "★★★★☆",
      id: 10,
    },
    {
      image: "/Images/herbal.jpg",
      name: "Herbal care product",
      price: 80,
      stars: "★★☆☆☆",
      id: 11,
    },
    {
      image: "/Images/medicalscissor.jpg",
      name: "Medical equipment",
      price: 40,
      stars: "★★☆☆☆",
      id: 12,
    },
  ];

  const recent = [
    {
      image: "/Images/recent1.jpg",
      name: "Prega news",
      price: 163,
      stars: "★★★★☆",
      id: 13,
    },
    {
      image: "/Images/recent2.jpg",
      name: "Ashwagandha",
      price: 305,
      stars: "★★☆☆☆",
      id: 14,
    },
    {
      image: "/Images/recent3.jpg",
      name: "Mama earth lotion",
      price: 800,
      stars: "★★★★☆",
      id: 15,
    },
    {
      image: "/Images/recent4.jpg",
      name: "Kidney tray",
      price: 100,
      stars: "★★☆☆☆",
      id: 16,
    },
  ];

  return (
    <>
      <section className={styles.parent_element}>
        <div className={`${styles.content_above} container`}>
          <div className={styles.heading}>
            <h1>
              Doctors Prescribe,
              <br />
              Meko Products
            </h1>
            <p>
              Great doctor if you need your family member to get effective
              immediate assistance,
              <br /> emergency treatment or a simple consultation,
            </p>
          </div>
          <div className={styles.btn}>
            <button>Shop now</button>
          </div>
        </div>
      </section>

      <section className={`${styles.sec_two} container  `}>
        <div className={`${styles.sec_outter} cmargin `}>
          <div className={styles.shop_container}>
            <h5>Most Viewed Products</h5>
            <div className={styles.card_hold}>
              {product?.map((item, index) => (
                <div key={index} className={styles.card_outter}>
                  <div className={styles.img_div}>
                    <div className={styles.above_text}>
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
                            toast.success(`${item.name} added to cart !`);
                          }}
                          className={styles.cart}
                        >
                          <BsCart4 />
                        </span>
                      </div>
                    </div>
                    <div className={styles.quantity_text}>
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
                  </div>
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

          <div className={`${styles.categories_hold} cmargin `}>
            <h5>Categories</h5>
            <div className={styles.products}>
              <div className={styles.image_collg}>
                <div className={styles.imgdiv}>
                  <div className={styles.aboveText}>
                    <span className={styles.spanWord}>Skin</span> <br /> Care
                  </div>
                  <Image
                    src="/Images/product1.jpg"
                    alt="loading.."
                    height={260}
                    width={260}
                  />
                </div>
                <div className={styles.imgdiv}>
                  <div className={styles.aboveText}>
                    <span className={styles.spanWord}>Weight</span> <br />{" "}
                    Management
                  </div>
                  <Image
                    src="/Images/product2.jpg"
                    alt="loading.."
                    height={260}
                    width={260}
                  />
                </div>
                <div className={styles.imgdiv}>
                  <div className={styles.aboveText}>
                    <span className={styles.spanWord}>Pain</span> <br /> Relief
                  </div>
                  <Image
                    src="/Images/product3.jpg"
                    alt="loading.."
                    height={260}
                    width={260}
                  />
                </div>
                <div className={styles.imgdiv}>
                  <div className={styles.aboveText}>
                    <span className={styles.spanWord}>Heart</span> <br />
                    health
                  </div>
                  <Image
                    src="/Images/product4.jpg"
                    alt="loading.."
                    height={260}
                    width={260}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.sec_three} container `}>
        <div className={`${styles.outter_layerr} cmargin `}>
          <div className={styles.above_content}>
            <h1>
              Clinical Equipments <br />
              Stellar Price
            </h1>

            <p>
              Great doctor if you need your family member to get effective
              immediate assistance,
              <br /> emergency treatment or a simple consultation.
            </p>
            <div className={styles.button}>
              <button>Shop now</button>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.four} container `}>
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
                          toast.success(`${item.name} added to cart !`);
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

      <section className={`${styles.four} container `}>
        <div className={`${styles.popular_parent} cmargin `}>
          <div className={styles.shop_container}>
            <h5>Recent Products</h5>
            <div className={styles.card_hold}>
              {recent?.map((item, index) => (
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

export default Shop;
