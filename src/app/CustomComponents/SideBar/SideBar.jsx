"use client";
import React from "react";
import styles from "./SideBar.module.scss";
import Image from "next/image";
import Link from "next/link";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { SlCalender } from "react-icons/sl";
import { LiaFileInvoiceSolid } from "react-icons/lia";
import { LuTimer } from "react-icons/lu";
import { FaSignInAlt } from "react-icons/fa";
import { RiMessage2Fill } from "react-icons/ri";
import { CgProfile } from "react-icons/cg";
import { GrUserSettings } from "react-icons/gr";
import { RiMentalHealthLine } from "react-icons/ri";
import { MdOutlineReviews } from "react-icons/md";
import { RiLoginBoxLine } from "react-icons/ri";
import { IoChatbubblesSharp } from "react-icons/io5";
import { TbPasswordFingerprint } from "react-icons/tb";
import { usePathname } from "next/navigation";
import { IoChatbubbleEllipses } from "react-icons/io5";

const SideBar = () => {
  const pathname = usePathname();
  return (
    <>
      <section className={styles.sec_left}>
        <div className={styles.profile_box}>
          <div className={styles.background_beats}>
            <Image
              src="/Images/beatsbg.jpg"
              width={353}
              height={140}
              alt="loading.."
            />
          </div>

          <div className={styles.bio_div}>
            <div className={styles.dr_icon}>
              <Image
                src="/Images/drpetroskie.jpg"
                alt="loading.."
                height={80}
                width={80}
              />
            </div>
            <h5>Dr. Petroskie Carlo</h5>
            <p>All-rounder</p>
          </div>
        </div>

        <div className={styles.menu_div}>
          <ul>
            <li>
              <Link
                className={
                  pathname === "/doctor/dashboard" ? styles.active : ""
                }
                href="/doctor/dashboard"
              >
                <span className={styles.icon_span}>
                  <MdOutlineSpaceDashboard />
                </span>
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                className={
                  pathname === "/doctor/appointment" ? styles.active : ""
                }
                href="/doctor/appointment"
              >
                <span className={styles.icon_span}>
                  <SlCalender />
                </span>
                Appointment
              </Link>
            </li>
            <li>
              <Link
                className={pathname === "/doctor/invoice" ? styles.active : ""}
                href="/doctor/invoice"
              >
                <span className={styles.icon_span}>
                  <LiaFileInvoiceSolid />
                </span>
                Invoices
              </Link>
            </li>
            <li>
              <Link
                className={pathname === "/doctor/chat" ? styles.active : ""}
                href="/doctor/chat"
              >
                <span className={styles.icon_span}>
                  <IoChatbubbleEllipses />
                </span>
                Chat
              </Link>
            </li>

            <li>
              <Link
                className={pathname === "/doctor/profile" ? styles.active : ""}
                href="/doctor/profile"
              >
                <span className={styles.icon_span}>
                  <CgProfile />
                </span>
                Profile
              </Link>
            </li>
            <li>
              <Link
                className={
                  pathname === "/doctor/profilesettings" ? styles.active : ""
                }
                href="/doctor/profilesettings"
              >
                <span className={styles.icon_span}>
                  <GrUserSettings />
                </span>
                Profile Settings
              </Link>
            </li>
            <li>
              <Link
                className={pathname === "/doctor/patients" ? styles.active : ""}
                href="/doctor/patients"
              >
                <span className={styles.icon_span}>
                  <RiMentalHealthLine />
                </span>
                Patients
              </Link>
            </li>
            <li>
              <Link
                className={
                  pathname === "/doctor/patientreview" ? styles.active : ""
                }
                href="/doctor/patientreview"
              >
                <span className={styles.icon_span}>
                  <MdOutlineReviews />
                </span>
                Patient Review
              </Link>
            </li>

            <li>
              <Link
                className={pathname === "/doctor/login" ? styles.active : ""}
                href="/login"
              >
                <span className={styles.icon_span}>
                  <RiLoginBoxLine />
                </span>
                Login
              </Link>
            </li>
            <li>
              <Link
                className={pathname === "/doctor/signIn" ? styles.active : ""}
                href="/signIn"
              >
                <span className={styles.icon_span}>
                  <FaSignInAlt />
                </span>
                SignUp
              </Link>
            </li>
            <li>
              <Link href="/doctor/forgot">
                <span className={styles.icon_span}>
                  <TbPasswordFingerprint />
                </span>
                Forgot Password
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
};

export default SideBar;
