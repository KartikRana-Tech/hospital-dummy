import React from "react";
import styles from "./Footer.module.scss";
import { MdKeyboardArrowRight } from "react-icons/md";
import { MdOutlineEmail } from "react-icons/md";
import { IoIosCall } from "react-icons/io";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FiLinkedin } from "react-icons/fi";
import Image from "next/image";
const Footer = () => {
  return (
    <>
      <footer className={`${styles.footer_parent} `}>
        <div className={` ${styles.content_holder}   container`}>
          <div className={` ${styles.outter_main}`}>
            <div className={styles.doctris_content}>
              <div className={styles.footer_logo}>
                <Image
                  src="/Images/doctrislogowhite.png"
                  width={115}
                  height={22}
                  alt="loading.."
                />
              </div>
              <p>
                Great doctor if you need your family member to get effective
                immediate assistance ,emergency treatement or a simple
                cunsultation
              </p>
            </div>

            <div className={styles.company_container}>
              <h5>Company</h5>

              <ul>
                <li>
                  <MdKeyboardArrowRight className={styles.arrow_right} /> About
                  us
                </li>
                <li>
                  <MdKeyboardArrowRight className={styles.arrow_right} />{" "}
                  Services
                </li>
                <li>
                  <MdKeyboardArrowRight className={styles.arrow_right} /> Team
                </li>
                <li>
                  <MdKeyboardArrowRight className={styles.arrow_right} />{" "}
                  Project
                </li>
                <li>
                  <MdKeyboardArrowRight className={styles.arrow_right} /> Blog
                </li>
                <li>
                  <MdKeyboardArrowRight className={styles.arrow_right} /> Login
                </li>
              </ul>
            </div>

            <div className={styles.department_container}>
              <h5>Departments</h5>
              <ul>
                <li>
                  <MdKeyboardArrowRight className={styles.arrow_icon} /> Eye
                  Care
                </li>
                <li>
                  <MdKeyboardArrowRight className={styles.arrow_icon} />{" "}
                  Psychotherapy
                </li>
                <li>
                  <MdKeyboardArrowRight className={styles.arrow_icon} /> Dental
                  Care
                </li>
                <li>
                  <MdKeyboardArrowRight className={styles.arrow_icon} />{" "}
                  Orthopedic
                </li>
                <li>
                  <MdKeyboardArrowRight className={styles.arrow_icon} />
                  Gynecology
                </li>
                <li>
                  <MdKeyboardArrowRight className={styles.arrow_icon} />{" "}
                  Neurology
                </li>
              </ul>
            </div>

            <div className={styles.contact_holder}>
              <h5>Contact us</h5>
              <div className={styles.email_div}>
                <MdOutlineEmail className={styles.email_icon} />
                <p>contact@exapmple.com</p>
              </div>
              <div className={styles.call_div}>
                <IoIosCall className={styles.call_icon} />{" "}
                <p>+152 534-468-854</p>
              </div>

              <div className={styles.social_icons}>
                <FaFacebook />
                <FaInstagram />
                <FaTwitter />
                <FiLinkedin />
              </div>
            </div>
          </div>
          <hr />
          <div className={styles.terms_footer}>
            <p>2025© Doctris. Design & Develop with by developer</p>
            <ul>
              <li>Terms</li> <li>Privacy</li> <li>About</li> <li>Contact</li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
