"use client";
import Image from "next/image";
import styles from "./Header.module.scss";
import Link from "next/link";
import { FaBars } from "react-icons/fa6";

import {
  IoCartOutline,
  IoLogoFacebook,
  IoLogoTwitter,
  IoSettingsOutline,
} from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { MdKeyboardArrowDown } from "react-icons/md";
import { PiShoppingCartSimpleFill } from "react-icons/pi";
import useCartStore from "../Zustand/Zustand";
import { IoMdLogOut } from "react-icons/io";
import { usePathname } from "next/navigation";
import { TfiTwitter } from "react-icons/tfi";
import { useEffect, useState } from "react";
import { GrDashboard } from "react-icons/gr";
import { IoLogoInstagram } from "react-icons/io";
import { FaBehance } from "react-icons/fa";
import { RiGlobalLine } from "react-icons/ri";
import { IoCloseSharp } from "react-icons/io5";
import { CiMail } from "react-icons/ci";
const Header = () => {
  const [profile, setProfile] = useState();
  const path = usePathname();
  const [phoneBar, setPhoneBar] = useState(false);
  const cartCount = useCartStore((s) => s.cart.length);
  const [settings, setSettings] = useState(false);

  const handleBar = () => {
    setPhoneBar(!phoneBar);
  };

  useEffect(() => {
    if (settings) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [settings]);

  const handleSettings = () => {
    setSettings(!settings);
  };

  const handleProfile = () => {
    setProfile(!profile);
  };

  const [search, setSearch] = useState(false);

  const handleSearch = () => {
    setSearch(!search);
  };

  useEffect(() => {
    if (search) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [search]);

  return (
    <>
      <nav className={styles.nav_bar}>
        <div className={`${styles.nav_container} container`}>
          <div className={styles.elements_container}>
            <div className={styles.logo}>
              <Link href="/">
                <Image
                  src="/Images/doctrislogo.png"
                  alt="logo"
                  height={25}
                  width={115}
                />
              </Link>
            </div>
            <div className={styles.left_elements}>
              <div className={styles.nav_items}>
                <ul>
                  <li>
                    <Link
                      href="/"
                      className={path === "/" ? styles.active : ""}
                    >
                      HOME
                      <MdKeyboardArrowDown className={styles.arrow_down} />
                    </Link>
                  </li>
                  <li className={styles.doctor_hover}>
                    <Link
                      href="/doctor/dashboard"
                      className={
                        path === "/doctor/dashboard" ? styles.active : ""
                      }
                    >
                      DOCTORS
                      <MdKeyboardArrowDown className={styles.arrow_down} />
                    </Link>
                    <div className={styles.dash_dropdown}>
                      <ul>
                        <li>
                          <Link
                            className={
                              path === "/doctor/dashboard" ? styles.active : ""
                            }
                            href="/doctor/dashboard"
                          >
                            DASHBOARD
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </li>
                  <li className={styles.patient_hover}>
                    <Link
                      href="/patients/dashboard"
                      className={
                        path === "/patients/dashboard" ? styles.active : ""
                      }
                    >
                      PATIENTS
                      <MdKeyboardArrowDown className={styles.arrow_down} />
                    </Link>
                    <div className={styles.dash_dropdown}>
                      <ul>
                        <li>
                          <Link
                            className={
                              path === "/patients/dashboard"
                                ? styles.active
                                : ""
                            }
                            href="/patients/dashboard"
                          >
                            DASHBOARD
                          </Link>
                        </li>
                        <li>
                          <Link
                            className={
                              path === "/patients/profile" ? styles.active : ""
                            }
                            href="/patients/profile"
                          >
                            PROFILE
                          </Link>
                        </li>
                        <li>
                          <Link
                            className={
                              path === "/patients/appointment"
                                ? styles.active
                                : ""
                            }
                            href="/patients/appointment"
                          >
                            APPOINTMENT
                          </Link>
                        </li>

                        <li>
                          <Link
                            className={
                              path === "/patients/invoices" ? styles.active : ""
                            }
                            href="/patients/invoices"
                          >
                            INVOICE
                          </Link>
                        </li>
                        <li>
                          <Link
                            className={
                              path === "/patients/newPatient"
                                ? styles.active
                                : ""
                            }
                            href="/patients/newPatient"
                          >
                            NEW PROFILE
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </li>
                  <li className={styles.pharmacy_hover}>
                    <Link
                      href="/pharmacy/pharmShop"
                      className={
                        path === "/pharmacy/pharmShop" ? styles.active : ""
                      }
                    >
                      PHARMACY
                      <MdKeyboardArrowDown className={styles.arrow_down} />
                    </Link>
                    <div className={styles.dash_dropdown}>
                      <ul>
                        <li>
                          <Link
                            className={
                              path === "/pharmacy/pharmShop"
                                ? styles.active
                                : ""
                            }
                            href="/pharmacy/pharmShop"
                          >
                            PHARMACY
                          </Link>
                        </li>
                        <li>
                          <Link
                            className={
                              path === "/pharmacy/shop" ? styles.active : ""
                            }
                            href="/pharmacy/shop"
                          >
                            SHOP
                          </Link>
                        </li>
                        <li>
                          <Link
                            className={
                              path === "/pharmacy/cart" ? styles.active : ""
                            }
                            href="/pharmacy/cart"
                          >
                            CART
                          </Link>
                        </li>

                        <li>
                          <Link
                            className={
                              path === "/pharmacy/medicine" ? styles.active : ""
                            }
                            href="/pharmacy/medicine"
                          >
                            MEDICINE DETAIL
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className={styles.icons_div}>
              <Link href="/pharmacy/cart">
                <PiShoppingCartSimpleFill className={styles.cart} />
                <span className={styles.cart_count}>{cartCount}</span>
              </Link>

              <IoSettingsOutline
                onClick={handleSettings}
                className={styles.settings}
              />
              {settings && (
                <div
                  onClick={handleSettings}
                  className={styles.settings_parent}
                >
                  <div className={styles.outter}>
                    <div className={styles.heading}>
                      <Image
                        src="/Images/doctrislogo.png"
                        height={22}
                        width={115}
                        alt="loading.."
                      />
                      <span onClick={handleSettings} className={styles.close}>
                        <IoCloseSharp />
                      </span>
                    </div>
                    <div className={styles.drawer}>
                      <div className={styles.content}>
                        <Image
                          src="/Images/settingPage.svg"
                          height={195}
                          width={225}
                          alt="loading.."
                        />

                        <h5>Get in touch !</h5>

                        <form>
                          <div className={styles.input}>
                            <label>Your Name *</label>
                            <input type="text" placeholder="First Name :" />
                          </div>
                          <div className={styles.input}>
                            <label>Your Email *</label>
                            <input type="text" placeholder=" Your email :" />
                          </div>
                          <div className={styles.input}>
                            <label>Subject</label>
                            <input type="text" placeholder=" Your subject:" />
                          </div>
                          <div className={styles.input}>
                            <label>Comments *</label>
                            <textarea type="text" placeholder=" Your email :" />
                          </div>
                        </form>
                        <div className={styles.bttn}>
                          <button>Send Message</button>
                        </div>
                      </div>
                    </div>
                    <div className={styles.socialIcons}>
                      <span className={styles.iconn}>
                        <IoCartOutline />
                      </span>
                      <span className={styles.iconn}>
                        <IoCartOutline />
                      </span>
                      <span className={styles.iconn}>
                        <FaBehance />
                      </span>
                      <span className={styles.iconn}>
                        <IoLogoFacebook />
                      </span>
                      <span className={styles.iconn}>
                        <IoLogoInstagram />
                      </span>
                      <span className={styles.iconn}>
                        <IoLogoTwitter />
                      </span>
                      <span className={styles.iconn}>
                        <CiMail />
                      </span>
                      <span className={styles.iconn}>
                        <RiGlobalLine />
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <CiSearch onClick={handleSearch} className={styles.search} />
              {search && (
                <div onClick={handleSearch} className={styles.searchBar}>
                  <div className={styles.contenT}>
                    <div className={styles.exit}>
                      <span className={styles.close}>
                        <IoCloseSharp />
                      </span>
                    </div>
                    <div className={styles.search_here}>
                      <h4>Search now.....</h4>
                      <div className={styles.btnInput}>
                        <input type="search" placeholder="Search" />
                        <button>Search</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <Image
                onClick={handleProfile}
                className={styles.doctor_petroskie}
                src="/Images/drpetroskie.jpg"
                height={35}
                width={35}
                alt="loading.."
              />
              {profile && (
                <div onClick={handleProfile} className={styles.login_div}>
                  <div className={styles.details}>
                    <div className={styles.image_bio}>
                      <Image
                        src="/Images/drpetroskie.jpg"
                        height={45}
                        alt="loadding.."
                        width={45}
                      />
                      <div className={styles.alias}>
                        <span className={styles.name}>CALVIN CARLO</span>
                        <small>ALL-ROUNDER</small>
                      </div>
                    </div>
                    <Link href="/doctor/dashboard">
                      <span className={styles.icon}>
                        <GrDashboard />
                      </span>
                      DASHBOARD
                    </Link>
                    <Link href="/doctor/profilesettings">
                      <span className={styles.icon}>
                        <IoSettingsOutline />
                      </span>
                      PROFILE SETTINGS
                    </Link>
                    <Link href="">
                      <span className={styles.icon}>
                        <IoMdLogOut />
                      </span>
                      LOGOUT
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div className={styles.list}>
              <FaBars onClick={handleBar} />
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
