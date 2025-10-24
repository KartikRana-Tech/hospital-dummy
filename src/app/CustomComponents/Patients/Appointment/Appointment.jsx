"use client";
import { useState } from "react";
import styles from "./Appointment.module.scss";
import { FaVirusCovid } from "react-icons/fa6";
import { MdOutlineHealthAndSafety } from "react-icons/md";
import { FaEye, FaMicroscope, FaStethoscope } from "react-icons/fa";
import { PiHeartbeatFill } from "react-icons/pi";

const Appointment = () => {
  const [filter, setFilter] = useState("clinic");
  const appointments = [
    {
      icon: <PiHeartbeatFill />,
      title: "Checkup",
      doctor: "Dr. Cristino M.",
      date: "5 May",
    },
    {
      icon: <FaMicroscope />,

      title: "Covid Test",
      doctor: "Dr. Alia Red.",
      date: "19 June",
    },
    {
      icon: <FaEye />,
      title: "Dentist",
      doctor: "Dr. Toni Ko.",
      date: "20 June",
    },
    {
      icon: <FaStethoscope />,
      title: "Eye Test",
      doctor: "Dr. Jessica",
      date: "31 Aug",
    },
    {
      icon: <MdOutlineHealthAndSafety />,

      title: "Orthopedic",
      doctor: "Dr. Elsie Sher.",
      date: "1 Sep",
    },
    {
      icon: <FaVirusCovid />,
      title: "Cardiology",
      doctor: "Dr. Marcus L.",
      date: "12 Sep",
    },
  ];
  return (
    <div className={`${styles.parent_div} container`}>
      <div className={`${styles.outter_main} cmargin `}>
        <div className={`${styles.content_heading} cmargin`}>
          <h3>Book an appointment</h3>
          <p>
            Great doctor if you need your family member to get effective
            immediate assistance, <br />
            emergency treatment or a simple consultation.
          </p>
          <ul>
            <li>DOCTRIS</li>
            <li>APPOINTMENT</li>
          </ul>
        </div>
        <div className={`${styles.list_holder}`}>
          <div className={styles.list_summary}>
            <ul>
              <li
                onClick={() => setFilter("clinic")}
                className={filter === "clinic" ? styles.active : ""}
              >
                <h5>Clinic Appointment</h5>
              </li>
              <li
                onClick={() => setFilter("online")}
                className={filter === "online" ? styles.active : ""}
              >
                <h5>Online Appointment</h5>
              </li>
            </ul>
          </div>
          {filter === "clinic" && (
            <div className={styles.clinic_summary}>
              <div className={styles.appointment_form}>
                <div className={styles.name_field}>
                  <label>Patient Name :</label>
                  <input type="text" placeholder="Patient Name " />{" "}
                </div>

                <div className={styles.dropdowns}>
                  <div>
                    <label>Department :</label>
                    <select>
                      Care
                      <option>Gynecologist</option>
                      <option>Physiotherapist</option>
                      <option>Orthopedic</option>
                      <option>Dentist</option>
                      <option>Urologist</option>
                      <option>Neurologist</option>
                      <option>Gyncologist</option>
                    </select>
                  </div>
                  <div>
                    <label> Dcotor :</label>
                    <select>
                      Care
                      <option>Dr.Calvin Carlo</option>
                      <option>Dr.Hussain Singh</option>
                      <option>Dr.Bruce Wayne</option>
                      <option>Dr.Btata Petroskie</option>
                      <option>Dr.Carl Johnson</option>
                      <option>Dr.Darwin Pathania</option>
                      <option>Dr.Kartik Rana</option>
                    </select>
                  </div>
                </div>
                <div className={styles.flexdivs}>
                  <div className={styles.inputField}>
                    <label>Your Email :</label>
                    <input type="text" placeholder="Your email " />{" "}
                  </div>
                  <div className={styles.inputField}>
                    <label>Your Phone :</label>
                    <input type="text" placeholder="Patient Name " />{" "}
                  </div>
                </div>
                <div className={styles.cmnt_box}>
                  <label>Comments :</label>
                  <textarea placeholder="Your Message:" />
                </div>
                <div className={styles.btn_box}>
                  <button>Books An Appointment</button>
                </div>
              </div>
            </div>
          )}
          {filter === "online" && (
            <div className={styles.online_summary}>
              <div className={styles.appointment_form}>
                <div className={styles.name_field}>
                  <label>Patient Name :</label>
                  <input type="text" placeholder="Patient Name " />
                </div>

                <div className={styles.dropdowns}>
                  <div>
                    <label>Department :</label>
                    <select>
                      Care
                      <option>Gynecologist</option>
                      <option>Physiotherapist</option>
                      <option>Orthopedic</option>
                      <option>Dentist</option>
                      <option>Urologist</option>
                      <option>Neurologist</option>
                      <option>Gyncologist</option>
                    </select>
                  </div>
                  <div>
                    <label> Dcotor :</label>
                    <select>
                      Care
                      <option>Dr.Calvin Carlo</option>
                      <option>Dr.Hussain Singh</option>
                      <option>Dr.Bruce Wayne</option>
                      <option>Dr.Btata Petroskie</option>
                      <option>Dr.Carl Johnson</option>
                      <option>Dr.Darwin Pathania</option>
                      <option>Dr.Kartik Rana</option>
                    </select>
                  </div>
                </div>
                <div className={styles.flexdivs}>
                  <div className={styles.inputField}>
                    <label>Your Email :</label>
                    <input type="text" placeholder="Your email " />{" "}
                  </div>
                  <div className={styles.inputField}>
                    <label>Your Phone :</label>
                    <input type="text" placeholder="Patient Name " />{" "}
                  </div>
                </div>
                <div className={styles.flexdivs}>
                  <div className={styles.inputField}>
                    <label>Date :</label>
                    <input type="text" placeholder="Select date:" />
                  </div>
                  <div className={styles.inputField}>
                    <label>Time :</label>
                    <input type="text" placeholder=" 00:00 PM" />{" "}
                  </div>
                </div>
                <div className={styles.cmnt_box}>
                  <label>Comments :</label>
                  <textarea placeholder="Your Message:" />
                </div>
                <div className={styles.btn_box}>
                  <button>Book An Appointment</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Appointment;
