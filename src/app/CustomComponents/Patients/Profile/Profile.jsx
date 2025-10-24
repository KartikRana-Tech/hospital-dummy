"use client";
import styles from "./Profile.module.scss";
import { TbMailFilled } from "react-icons/tb";
import { MdOutlineAddIcCall, MdOutlineHealthAndSafety } from "react-icons/md";
import Image from "next/image";
import { FaEye, FaPaperPlane, FaStethoscope } from "react-icons/fa";
import { IoIosMore, IoMdMailUnread } from "react-icons/io";
import { GiKneeCap } from "react-icons/gi";
import { FaCircleUser, FaMicroscope, FaVirusCovid } from "react-icons/fa6";
import { FaMapLocationDot } from "react-icons/fa6";
import { useState } from "react";
import { PiHeartbeatFill } from "react-icons/pi";
import { FcApproval } from "react-icons/fc";

const Profile = () => {

  const card = [
    {
      icon: <FaPaperPlane />,
      title: "New Messages",
      text: "Due to its wide knsdklfnsd spread use as filler text",
    },
    {
      icon: <IoMdMailUnread />,
      title: "Latest Proposals",
      text: "Due to its wide spread dojfneflj use as filler text",
    },
  ];
  const bills = [
    {
      icon: <FaVirusCovid />,
      title: "Covid Test",
      status: "Full bill paid",
      statusIcon: <FcApproval />,
    },
    {
      icon: <FaMicroscope />,
      title: "Checkup",
      status: "Full bill paid",
      statusIcon: <FcApproval />,
    },
    {
      icon: <FaStethoscope />,
      title: "Dentist",
      status: "Full bill paid",
      statusIcon: <FcApproval />,
    },
    {
      icon: <FaEye />,
      title: "Eye Test",
      statusIcon: <FcApproval />,

      status: "Full bill paid",
    },

    {
      icon: <MdOutlineHealthAndSafety />,
      title: "Orthopedic",
      status: "Full bill paid",

      statusIcon: <FcApproval />,
    },
    {
      icon: <PiHeartbeatFill />,
      title: "Physiotherapy",
      status: "Full bill paid",
      statusIcon: <FcApproval />,
    },
  ];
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
  const [filter, setFilter] = useState("profile");
  const reports = [{ title: "Complete your profile", progress: 84 }];

  return (
    <div className={`${styles.main_parent} container`}>
      <div className={`${styles.outter_main} cmargin`}>
        <section className={styles.sec_left}>
          <div className={styles.bothhere}>
            <div className={styles.profile_box}>
              <div className={styles.background_beats}>
                <Image
                  src="/Images/bgpatient.jpg"
                  width={353}
                  height={130}
                  alt="loading.."
                />
              </div>

              <div className={styles.bio_div}>
                <div className={styles.dr_icon}>
                  <Image
                    src="/Images/person5.jpg"
                    alt="loading.."
                    height={80}
                    width={80}
                  />
                </div>
                <h5>Dr.Rey Mysterio</h5>
                <p>All-rounder</p>
              </div>
            </div>
            <div className={styles.profile_content}>
              <div className={styles.chart_holder}>
                <div className={styles.report_bars}>
                  {reports?.map((item, index) => (
                    <div key={index} className={styles.bargraph}>
                      <span className={styles.title}>{item.title}</span>
                      <span className={styles.progress}>{item.progress}%</span>
                      <div className={styles.progress_bar}>
                        <div
                          className={styles.progress_fill}
                          style={{ width: `${item.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className={styles.profile_info}>
                <div className={styles.element_one}>
                  <span className={styles.icon}>
                    <FaCircleUser />
                  </span>
                  <h6>Gender</h6>
                  <p>Female</p>
                </div>
              </div>
              <div className={styles.profile_info}>
                <div className={styles.element_one}>
                  <span className={styles.icon}>
                    <TbMailFilled />
                  </span>
                  <h6> Birthday</h6>
                  <p>13th Sep 2000</p>
                </div>
              </div>
              <div className={styles.profile_info}>
                <div className={styles.element_one}>
                  <span className={styles.icon}>
                    <MdOutlineAddIcCall />
                  </span>
                  <h6>Phone No.</h6>
                  <p>+(125) 458=8547</p>
                </div>
              </div>
              <div className={styles.profile_info}>
                <div className={styles.element_one}>
                  <span className={styles.icon}>
                    <FaMapLocationDot />
                  </span>
                  <h6>Address</h6>
                  <p>Monaco,Denmark</p>
                </div>
              </div>
              <div className={styles.profile_info}>
                <div className={styles.element_one}>
                  <span className={styles.icon}>
                    <FaCircleUser />
                  </span>
                  <h6>Blood Group</h6>
                  <p>B+</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className={styles.sec_right}>
          <div className={styles.sec_two_outter}>
            <div className={styles.list_holder}>
              <div className={styles.list_summary}>
                <ul>
                  <li
                    onClick={() => setFilter("profile")}
                    className={filter === "profile" ? styles.active : ""}
                  >
                    <h5>Profile</h5>
                  </li>
                  <li
                    onClick={() => setFilter("profileSettings")}
                    className={
                      filter === "profileSettings" ? styles.active : ""
                    }
                  >
                    <h5>Profile Settings</h5>
                  </li>
                </ul>
              </div>
              {filter === "profile" && (
                <div className={styles.profile_summary}>
                  <h5>Introduction</h5>
                  <p>
                    Web designers to occupy the space which will later be filled
                    with 'real' content. This is required when, for example, the
                    final text is not yet available. Dummy text is also known as
                    'fill text'. Dummy texts have been in use by typesetters
                    since the 16th century.
                  </p>

                  <div className={styles.drawer_container}>
                    <div className={styles.thirdrow_div}>
                      <div className={styles.appointment_data}>
                        <div className={styles.heading_data}>
                          <h6>Doctor's Appointment</h6>
                        </div>

                        <div className={styles.list_drawer}>
                          {appointments?.map((item, index) => (
                            <div className={styles.card_holder} key={index}>
                              <div className={styles.data_drawer}>
                                <div className={styles.left_content}>
                                  {item.icon}
                                  <div className={styles.information}>
                                    <h6>{item.title}</h6>
                                    <p>{item.doctor}</p>
                                  </div>
                                </div>
                                <span className={styles.date}>{item.date}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className={styles.payments_div}>
                      <div className={styles.appointment_data}>
                        <div className={styles.heading_data}>
                          <h6>Payments</h6>
                        </div>

                        <div className={styles.list_drawer}>
                          {bills?.map((item, index) => (
                            <div className={styles.card_holder} key={index}>
                              <div className={styles.data_drawer}>
                                <div className={styles.information}>
                                  <h6>{item.title}</h6>
                                  <p>{item.status}</p>
                                </div>
                                {item.statusIcon}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={styles.fliers_div}>
                    <h6>Contact</h6>
                    <div className={styles.div_card}>
                      {card?.map((item, index) => (
                        <div key={index} className={styles.fliers_card}>
                          <div className={styles.icon_photo}>
                            <span className={styles.flier_icon}>
                              {item.icon}
                            </span>
                          </div>
                          <h4>{item.title}</h4>
                          <p>{item.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {filter === "profileSettings" && (
                <div className={styles.setting_summary}>
                  <div className={styles.main_parent}>
                    <div className={styles.heading_content}>
                      <div className={styles.main_heading}>
                        <h5>Personal Information :</h5>
                      </div>
                      <div className={styles.upload_image}>
                        <div className={styles.image_logo}>
                          <Image
                            src="/Images/drpetroskie.jpg"
                            height={80}
                            width={80}
                            alt="loading.."
                          />
                        </div>
                        <div className={styles.change_content}>
                          <h5>Upload your picture</h5>
                          <p>
                            For best results, use an image at least 256px by
                            256px in either .jpg or .png format
                          </p>
                        </div>
                        <div className={styles.button_holder}>
                          <button className={styles.upload_btn}>Upload</button>
                          <button className={styles.remove_btn}>Remove</button>
                        </div>
                      </div>
                      <div className={styles.update_form}>
                        <div className={styles.input_field}>
                          <label>First name</label>
                          <input placeholder="First Name :" type="text" />
                        </div>
                        <div className={styles.input_field}>
                          <label>Last Name</label>
                          <input type="text" placeholder="Last Name" />
                        </div>

                        <div className={styles.input_field}>
                          <label>Your Email</label>
                          <input type="text" placeholder="Your Email" />
                        </div>
                        <div className={styles.input_field}>
                          <label>Phone no.</label>
                          <input placeholder="Phone no." />
                        </div>
                      </div>
                      <div className={styles.last_div}>
                        <div className={styles.input_checkbox}>
                          <label>Your bio here :</label>
                          <textarea placeholder="Bio :" />
                        </div>
                        <div className={styles.save_btn}>
                          <button>Save Changes</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Profile;
