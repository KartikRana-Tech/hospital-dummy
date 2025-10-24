"use client";
import React, { useState } from "react";
import styles from "./Profile.module.scss";
import Image from "next/image";
import { FiLinkedin } from "react-icons/fi";
import { SlSocialFacebook } from "react-icons/sl";
import { FaGithub } from "react-icons/fa6";
import { SlSocialTwitter } from "react-icons/sl";
import { FaPaperPlane } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { GiTimeTrap } from "react-icons/gi";
import { CiHeart } from "react-icons/ci";
import { IoCallOutline } from "react-icons/io5";
import { MdOutlineAlternateEmail } from "react-icons/md";

const Profile = () => {
  const card = [
    {
      icon: <IoCallOutline />,
      title: "Phone",
      text: "Due to its wide connection , tollfree .Anytime-anywhere",
    },
    {
      icon: <IoMdMail />,
      title: "Latest Proposals",
      text: "Due to its wide spread dojfneflj use as filler text",
    },
    {
      icon: <MdOutlineAlternateEmail />,
      title: " E-mail",
      text: "Due to its wide spread use as filler text ,so basically",
    },
    {
      icon: <CiHeart />,
      title: "Saved Items",
      text: "Due to its wide spread  skiveef wovnwdsd use as filler text",
    },
  ];
  const doctors = [
    {
      id: 1,
      name: "Calvin Carlo",
      specialty: "Eye Care",
      rating: 5,
      stars: "★★★★★",
      address: "63, PG Shustoke, UK",
      time: "Mon: 2:00PM - 6:00PM",
      price: "$75 USD / Visit",
      image: "/Images/chick.jpg", // replace with actual path
      socials: {
        facebook: "#",
        linkedin: "#",
        instagram: "#",
        twitter: "#",
      },
    },
    {
      id: 2,
      name: "Sophia Taylor",
      specialty: "Gynecologist",
      rating: 4,
      stars: "★★★★☆",
      address: "21, Oxford Street, London",
      time: "Tue: 10:00AM - 4:00PM",
      price: "$90 USD / Visit",
      image: "/Images/doctortwo.jpg",
      socials: {
        facebook: "#",
        linkedin: "#",
        instagram: "#",
        twitter: "#",
      },
    },
    {
      id: 3,
      name: "Michael Smith",
      specialty: "Dentist",
      rating: 5,
      stars: "★★★★★",
      address: "89, Main Street, New York",
      time: "Fri: 1:00PM - 5:00PM",
      price: "$100 USD / Visit",
      image: "/Images/doctorfour.jpg",
      socials: {
        facebook: "#",
        linkedin: "#",
        instagram: "#",
        twitter: "#",
      },
    },
    {
      id: 4,
      name: "Emma Wilson",
      specialty: "Cardiologist",
      rating: 5,
      stars: "★★★★★",
      address: "77, Central Park, New York",
      time: "Wed: 9:00AM - 1:00PM",
      price: "$120 USD / Visit",
      image: "/Images/person10.jpg",
      socials: {
        facebook: "#",
        linkedin: "#",
        instagram: "#",
        twitter: "#",
      },
    },
  ];

  const [filter, setFilter] = useState("overview");
  return (
    <>
      <div className={`${styles.main_parent} container `}>
        <div className={`${styles.sec_one} `}>
          <div className={styles.doctor_perfect}>
            <Image
              src="/Images/doctorperfect.png"
              width={380}
              height={420}
              alt="loading.."
            />
          </div>
          <div className={styles.doctor_bio}>
            <span className={styles.small_text}>
              25th December, 2020 - 5:00PM
            </span>
            <h4>
              Good Morning! <br />
              <span className={styles.doctor_name}>Dr.Christiana Burrell</span>
            </h4>
            <p>
              Great doctor if you need your family member to get effective
              immediate assistance, emergency treatment or a simple
              consultation.
            </p>
            <span className={styles.patients_left}>
              You have
              <span className={styles.patients_qunatity}>18 patients</span>{" "}
              remaining today!
            </span>
          </div>
        </div>

        <div className={styles.sec_two}>
          <div className={styles.list_holder}>
            <div className={styles.list_summary}>
              <ul>
                <li
                  onClick={() => setFilter("overview")}
                  className={filter === "overview" ? styles.active : ""}
                >
                  <h5>Overview</h5>
                </li>
                <li
                  onClick={() => setFilter("experience")}
                  className={filter === "experience" ? styles.active : ""}
                >
                  <h5>Experience</h5>
                </li>
                <li
                  onClick={() => setFilter("reviews")}
                  className={filter === "reviews" ? styles.active : ""}
                >
                  <h5>Reviews</h5>
                </li>
                <li
                  onClick={() => setFilter("location")}
                  className={filter === "location" ? styles.active : ""}
                >
                  <h5>Location</h5>
                </li>
                <li
                  onClick={() => setFilter("time table")}
                  className={filter === "time table" ? styles.active : ""}
                >
                  <h5>About us</h5>
                </li>
              </ul>
            </div>
            {filter === "overview" && (
              <div className={styles.overview_summary}>
                <h5>Dr.Christopher Burrell</h5>
                <span className={styles.dr_type}>
                  Gyncecologist,<span className={styles.dr_study}>Ph.D</span>
                </span>
                <p>
                  A gynecologist is a surgeon who specializes in the female
                  reproductive system, which includes the cervix, fallopian
                  tubes, ovaries, uterus, vagina and vulva. Menstrual problems,
                  contraception, sexuality, menopause and infertility issues are
                  diagnosed and treated by a gynecologist; most gynecologists
                  also provide prenatal care, and some provide primary care.
                </p>
                <h6>Specialties</h6>
                <ul>
                  <li>Women's health services</li>
                  <li>Pregnancy care</li>
                  <li>Specialty care</li>
                  <li>Conclusion</li>
                </ul>

                <div className={styles.card_parent}>
                  {doctors?.map((item, index) => (
                    <div className={styles.card_holder} key={index}>
                      <div className={styles.doctor_image}>
                        <Image
                          src={item.image}
                          height={250}
                          width={250}
                          alt="loading."
                        />
                      </div>
                      <div className={styles.content_div}>
                        {" "}
                        <span className={styles.doctor_name}>{item.name}</span>
                        <br />
                        <span className={styles.doctor_specialty}>
                          {item.specialty}
                        </span>
                        <div className={styles.rating_div}>
                          <span className={styles.star_count}>
                            {item.stars}
                          </span>
                          <span className={styles.rating_score}>
                            {item.rating}
                          </span>
                        </div>
                        <ul>
                          <li>{item.address}</li>
                          <li>{item.time}</li>
                          <li>{item.price}</li>
                        </ul>
                        <div className={styles.social_icons}>
                          <span className={styles.icon_single}>
                            <SlSocialFacebook />
                          </span>
                          <span className={styles.icon_single}>
                            <FiLinkedin />
                          </span>
                          <span className={styles.icon_single}>
                            <FaGithub />
                          </span>
                          <span className={styles.icon_single}>
                            <SlSocialTwitter />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {filter === "experience" && (
              <div className={styles.experience_summary}>
                <h5>Experience</h5>
                <p>
                  The most well-known dummy text is the 'Lorem Ipsum', which is
                  said to have originated in the 16th century. Lorem Ipsum is
                  composed in a pseudo-Latin language which more or less
                  corresponds to 'proper' Latin. It contains a series of real
                  Latin words. This ancient dummy text is also incomprehensible,
                  but it imitates the rhythm of most European languages in Latin
                  script. The advantage of its Latin origin and the relative
                  meaninglessness of Lorum Ipsum is that the text does not
                  attract attention to itself or distract the viewer's attention
                  from the layout.
                </p>
              </div>
            )}
            {filter === "reviews" && (
              <div className={styles.reviews_summary}>
                {" "}
                <div className={styles.review_div}>
                  <div className={styles.heading_main}>
                    <h6>Patient's Review</h6>
                  </div>
                  <div className={styles.review_content}>
                    <p>
                      Its been a very long and lazy day,laziness seems very
                      likely.The truth is beautifull & easy roads leads to hell
                      and tough , hard roads leads to heaven .Evevrything we do
                      is done by our own choice.
                    </p>
                    <div className={styles.patient_bio}>
                      <div className={styles.patient_selfie}>
                        <Image
                          src="/Images/chick.jpg"
                          width={100}
                          height={95}
                          alt="loading.."
                        />
                      </div>
                      <div className={styles.patient_info}>
                        <p>★★★✩✩</p>
                        <h5>- Marcus Aurilius</h5>
                      </div>
                    </div>
                    <div className={styles.brand_icons}>
                      <Image
                        src="/Images/brand3.jpg"
                        width={125}
                        height={25}
                        alt="brand"
                      />
                      <Image
                        src="/Images/brand4.jpg"
                        width={125}
                        height={25}
                        alt="brand"
                      />
                      <Image
                        src="/Images/brand5.jpg"
                        width={125}
                        height={25}
                        alt="brand"
                      />
                      <Image
                        src="/Images/brand6.jpg"
                        width={125}
                        height={25}
                        alt="brand"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
            {filter === "location" && (
              <div className={styles.location_summary}>
                <Image
                  src="/Images/location.jpg"
                  width={1100}
                  height={350}
                  alt="loading.."
                />
              </div>
            )}
            {filter === "time table" && (
              <div className={styles.time_summary}>
                <div className={styles.fliers_div}>
                  <div className={styles.div_card}>
                    {card?.map((item, index) => (
                      <div key={index} className={styles.fliers_card}>
                        <div className={styles.icon_photo}>
                          <span className={styles.flier_icon}>{item.icon}</span>
                        </div>
                        <h4>{item.title}</h4>
                        <p>{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
