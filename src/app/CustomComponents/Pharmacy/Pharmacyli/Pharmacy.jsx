import React from "react";
import styles from "./Pharmacy.module.scss";
import { FaApple } from "react-icons/fa";
import { MdChevronRight } from "react-icons/md";
import { FaChevronRight } from "react-icons/fa6";
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { BsPhone } from "react-icons/bs";
import Image from "next/image";
const Pharmacy = () => {
  return (
    <>
      <section className={`${styles.hero_container}  `}>
        <div className={`${styles.headlines}  container`}>
          <span className={styles.trusted}>Trusted care</span>
          <h1>Provide genuine medicine</h1>
          <p>
            Great doctor if you need your family member to get effective
            immediate <br />
            assistance, emergency treatment or a simple consultation.
          </p>
          <button>Shop now</button>
        </div>
      </section>

      <div className={`${styles.parent_all} cmargin `}>
        <div className={`${styles.parent_layer} container `}>
          <section className={`${styles.sec_two} `}>
            <div className={`${styles.two_outter}  `}>
              <div className={`${styles.heading} `}>
                <h4>Browse medicines & health products</h4>
                <p>
                  Great doctor if you need your family member to get effective
                  immediate assistance,
                  <br /> emergency treatment or a simple consultation.
                </p>
              </div>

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
                      <span className={styles.spanWord}>Pain</span> <br />{" "}
                      Relief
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
                  <div className={styles.imgdiv}>
                    <div className={styles.aboveText}>
                      <span className={styles.spanWord}>Cough</span> <br /> Cold
                    </div>
                    <Image
                      src="/Images/product5.jpg"
                      alt="loading.."
                      height={260}
                      width={260}
                    />
                  </div>
                  <div className={styles.imgdiv}>
                    <div className={styles.aboveText}>
                      <span className={styles.spanWord}>A.I.D.S</span>
                    </div>
                    <Image
                      src="/Images/product6.jpg"
                      alt="loading.."
                      height={260}
                      width={260}
                    />
                  </div>
                  <div className={styles.imgdiv}>
                    <div className={styles.aboveText}>
                      <span className={styles.spanWord}>Personal</span>
                    </div>
                    <Image
                      src="/Images/person5.jpg"
                      alt="loading.."
                      height={260}
                      width={260}
                    />
                  </div>
                  <div className={styles.imgdiv}>
                    <div className={styles.aboveText}>
                      <span className={styles.spanWord}>Consult</span>
                    </div>
                    <Image
                      src="/Images/person3.jpg"
                      alt="loading.."
                      height={260}
                      width={260}
                    />
                  </div>
                </div>
                <div className={styles.more_btn}>
                  <button>See more</button>
                </div>
              </div>
            </div>
          </section>

          <section className={`${styles.sec_three} cmargin`}>
            <div className={styles.customer_head}>
              <h4>Out Trusted Customers</h4>
              <p>
                Great doctor if you need your family to get effective immediate
                assistance,
                <br /> emergency treatment or a simple consultation.
              </p>
            </div>
            <div className={styles.brand_icons}>
              <div className={styles.image}>
                <Image
                  src="/Images/brand1.png"
                  width={125}
                  height={25}
                  alt="loading.."
                />
              </div>
              <div className={styles.image}>
                <Image
                  src="/Images/brand2.jpg"
                  width={125}
                  height={25}
                  alt="loading.."
                />
              </div>
              <div className={styles.image}>
                <Image
                  src="/Images/brand3.jpg"
                  width={125}
                  height={25}
                  alt="loading.."
                />
              </div>
              <div className={styles.image}>
                <Image
                  src="/Images/brand4.jpg"
                  width={125}
                  height={25}
                  alt="loading.."
                />
              </div>
              <div className={styles.image}>
                <Image
                  src="/Images/brand5.jpg"
                  width={125}
                  height={25}
                  alt="loading.."
                />
              </div>
              <div className={styles.image}>
                <Image
                  src="/Images/brand6.jpg"
                  width={125}
                  height={25}
                  alt="loading.."
                />
              </div>
            </div>
            <div className={`${styles.container_holder} cmargin `}>
              <div className={styles.consult_desk}>
                <div className={styles.aboveTxt}>
                  <p>
                    Chat with a
                    <br />
                    <span className={styles.bigspan}>Doctor</span>
                  </p>
                </div>
                <p> Introducing consultation desk</p>
                <h4>
                  Dont't seld medicate.Talk to an expert.Consult a doctor in 2
                  minutes.
                </h4>
                <Image
                  src="/Images/consultImg.jpg"
                  height={365}
                  width={540}
                  alt="loading."
                />
              </div>
              <div className={styles.consult_desk}>
                <div className={styles.aboveTxt}>
                  <p>
                    Home delivery in
                    <br />
                    <span className={styles.bigspan}>2 Hours</span>
                  </p>
                </div>
                <p> Introducing fast delivery</p>
                <h4>
                  Tired of waiting in a queue? Too weak to go down and buy
                  medicines?
                </h4>
                <Image
                  src="/Images/delivery.jpg"
                  height={365}
                  width={540}
                  alt="loading."
                />
              </div>
            </div>
            <div className={styles.review_holder}>
              <div className={styles.person_review}>
                <p>
                  "It seem sthat only fragment of the original text remain in
                  the lorem Ipsum texts used today.The most well known dummy
                  text which is said to have originated in the 16th century."
                  ,Wher as you know we today working very impatiously towards
                  vision.
                </p>
                <Image
                  src="/Images/person10.jpg"
                  height={65}
                  width={65}
                  alt="loading"
                />
                <span className={styles.stars}> ★★★★</span>
                <h6>
                  Jill Filson <span className={styles.profession}>M.D</span>
                </h6>
              </div>
            </div>
          </section>

          <section className={styles.sec_fourth}>
            <div className={styles.both_element}>
              <div className={styles.img_side}>
                <Image
                  src="/Images/phones.jpg"
                  width={450}
                  height={565}
                  alt="loading."
                />
              </div>
              <div className={styles.content_right}>
                <div className={styles.download}>
                  <span className={styles.app_word}>Apps</span>
                  <span className={styles.download_now}>
                    Download now
                    <span className={styles.dropdown}>
                      <MdChevronRight />
                    </span>
                  </span>
                </div>
                <h4>
                  Available for your
                  <br /> Smartphones
                </h4>
                <p>
                  Great doctor if you need your family member to get effective
                  emmediate assistance,
                  <br /> emergency treatement or a simple consultation.
                </p>
                <div className={styles.social_btns}>
                  <button>
                    <FaApple />
                    App Store
                  </button>
                  <button>
                    <IoLogoGooglePlaystore />
                    Play Store
                  </button>
                </div>

                <div className={styles.installment}>
                  <div className={styles.content_div}>
                    <div className={styles.phone_icon}>
                      <BsPhone />
                    </div>
                    <div className={styles.tips}>
                      <h6>Install app now on your cellphones</h6>
                      <span className={styles.learn_more}>Learn More →</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Pharmacy;
