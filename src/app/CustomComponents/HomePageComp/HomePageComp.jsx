"use client";
import React from "react";
import styles from "./HomePage.module.scss";
import Image from "next/image";
import { FaNotesMedical } from "react-icons/fa";
import { FaClock } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import { RiPsychotherapyFill } from "react-icons/ri";
import { LuStethoscope } from "react-icons/lu";
import { BsCapsule } from "react-icons/bs";
import { FaMicroscope } from "react-icons/fa";
import { TbHeartRateMonitor } from "react-icons/tb";
import { IoMdPerson } from "react-icons/io";
import { TbTransactionEuro } from "react-icons/tb";
import { SlCalender } from "react-icons/sl";
import { CiClock2 } from "react-icons/ci";
import { FcLike } from "react-icons/fc";
import { FcComments } from "react-icons/fc";
import { IoSettingsOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { MdKeyboardArrowDown } from "react-icons/md";
import Link from "next/link";

const HomePageComp = () => {
  const news = [
    {
      img: "/Images/news1.jpg",
      date: "13th Sep 2024",
      time: "5 min read",
      description: "Easily connect to doctor and make a treatment",
      likes: 33,
      comment: 11,
    },
    {
      img: "/Images/news2.jpg",
      date: "29th Nov 2023",
      time: "5 min read",
      description: " Lockdowns lead to fewer people seeking medical care",
      likes: 25,
      comment: 14,
    },
    {
      img: "/Images/news3.jpg",
      date: "06th oct 2004",
      time: "10 min read",
      description: "I am a sick doctor, come have a visit or book apointment. ",
      likes: 42,
      comment: 18,
    },
  ];

  const doctors = [
    {
      image: "/Images/drpetroskie.jpg",
      name: "Petroskie Blender",
      type: "Eye Care",
    },
    {
      image: "/Images/doctortwo.jpg",
      name: "Shawn Murphy",
      type: "M.B.B.S,Orthopedic",
    },
    {
      image: "/Images/doctorthree.jpg",
      name: "Cristiano Ronaldo",
      type: "M.B.B.S,Gynecologist",
    },
    {
      image: "/Images/doctorfour.jpg",
      name: "Kartik Rana",
      type: "Psychology",
    },
  ];

  const facilities = [
    {
      icon: <FaEye />,
      type: "Psychotherapy",
      description:
        "There is now an abundance of readable dummy texts required purely to fill a space.",
    },
    {
      icon: <RiPsychotherapyFill />,
      type: "Orthopedic",
      description:
        "There is now an abundance of readable dummy texts required purely to fill a space.",
    },
    {
      icon: <LuStethoscope />,
      type: "Cardiology",
      description:
        "There is now an abundance of readable dummy texts required purely to fill a space.",
    },
    {
      icon: <BsCapsule />,
      type: "eyecare",
      description:
        "There is now an abundance of readable dummy texts required purely to fill a space.",
    },
    {
      icon: <FaMicroscope />,
      type: "Primary Care",
      description:
        "There is now an abundance of readable dummy texts required purely to fill a space.",
    },
    {
      icon: <TbHeartRateMonitor />,
      type: "Dental Care",
      description:
        "There is now an abundance of readable dummy texts required purely to fill a space.",
    },
    {
      icon: <IoMdPerson />,
      type: "Gynecology",
      description:
        "There is now an abundance of readable dummy texts required purely to fill a space.",
    },
    {
      icon: <TbTransactionEuro />,
      type: "Neurology",
      description:
        "There is now an abundance of readable dummy texts required purely to fill a space.",
    },
  ];
  return (
    <>
      <div className={styles.hero_container}>
        <div className={`${styles.content_container} container`}>
          <div className={styles.image_heartbeat}>
            <Image
              src="/Images/heartbeat.png"
              width={60}
              height={50}
              alt="loading.."
            />
          </div>
          <h4>
            Meet the <br /> best doctor
          </h4>
          <p>
            Great doctor if you need your family member to get effective
            immediate
            <br /> assistance, emergency treatment or a simple consultation.
          </p>
          <div className={styles.appointment_div}>
            <button>Make Appointment</button>
            <p className={styles.span_text}>
              T&C apply. Please read Terms and Conditions
            </p>
          </div>
        </div>
      </div>

      <section className={styles.sec_two}>
        <div className={`${styles.parent_holder} container `}>
          <div className={styles.content_box}>
            <Image
              src="/Images/heartbeat.png"
              height={30}
              width={30}
              alt="loading.."
            />
            <h5>Emergency Cases</h5>
            <p>
              This is required when, for example,the is not yet available.Dummy
              text is also known as 'Fill text'.
            </p>
          </div>
          <div className={`${styles.content_boxx}`}>
            <FaNotesMedical className={styles.card_icons} />
            <h5>Emergency Cases</h5>
            <p>
              This is required when, for example,the is not yet available.Dummy
              text is also known as 'Fill text'.
            </p>
          </div>
          <div className={styles.content_boxxx}>
            <FaClock className={styles.card_icons} />
            <h5>Emergency Cases</h5>
            <p>
              This is required when, for example,the is not yet available.Dummy
              text is also known as 'Fill text'.
            </p>
          </div>
        </div>

        <div className={`${styles.outter_container} container`}>
          <div className={styles.mix_image}>
            <Image
              src="/Images/mixphoto.jpg"
              width={450}
              height={530}
              alt="loading.."
            />
          </div>
          <div className={styles.written_content}>
            <h4>About our Treatements</h4>
            <p>
              Great doctor if you need your family member to get effective
              immediate assistance, examination, emergency treatment or a simple
              consultation. Thank you.
            </p>
            <br />
            <p>
              The most well-known dummy text is the 'Lorem Ipsum', which is said
              to have originated in the 16th century. Lorem Ipsum is composed in
              a pseudo-Latin language which more or less corresponds to 'proper'
              Latin. It contains a series of real Latin words.
            </p>
            <div className={styles.readmore_button}>
              <button>Read more →</button>
            </div>
          </div>
        </div>

        <div className={`${styles.services_parent} container`}>
          <div className={styles.service_heading}>
            <span className={styles.span_department}>Departments</span>
            <h4>Our Medical Services</h4>
            <p>
              Great doctor if you need your family member to get effective
              immediate assistance,
              <br /> emergency treatment or a simple consultation
            </p>
          </div>
        </div>
        <div className={`${styles.cards_parent} container`}>
          <div className={styles.cards_holder}>
            {facilities?.map((item, index) => (
              <div className={styles.card_summary} key={index}>
                <div className={styles.icon_div}>{item.icon} </div>
                <h3> {item.type}</h3>
                <p> {item.description}</p>
                <span className={styles.read_more}>Read more →</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.sec_three} container`}>
        <div className={styles.heading_holder}>
          <div className={styles.content_div}>
            <h4>Doctor</h4>
            <p>
              I am a doctor but sick doctor if you need your family member to
              get effective immediate assistance,
              <br /> emergency treatment or a simple consultation.
            </p>
          </div>
        </div>

        <div className={styles.doctors_container}>
          {doctors?.map((item, index) => (
            <div className={styles.doctor_card} key={index}>
              <div>
                <Image
                  src={item.image}
                  height={261}
                  width={261}
                  alt="loading.."
                />
              </div>
              <h5>{item.name}</h5>
              <p>{item.type}</p>
            </div>
          ))}
        </div>
        <div className={styles.seemore_btn}>
          <button>See more</button>
        </div>
      </section>

      <section className="cmargin">
        <div>
          <div className={`${styles.image_holds} container`}>
            <Image
              src="/Images/herobackground.png"
              alt="image"
              objectFit="cover"
              fill={true}
            />
          </div>
        </div>
      </section>

      <section className={`${styles.sec_fourth} `}>
        <div className={`${styles.master_div}  container`}>
          <div className={`${styles.color_div} `}>
            <div className={styles.headings_parent}>
              <div className={styles.content_headings}>
                <h1>99%</h1>
                <h5>Positive feedback</h5>
                <p>From Doctors</p>
              </div>
              <div className={styles.content_headings}>
                <h1>25+</h1>
                <h5>Experienced Clinincs</h5>
                <p>High Qualified</p>
              </div>
              <div className={styles.content_headings}>
                <h1>1,251+</h1>
                <h5>Questions & Answers</h5>
                <p>Your Questions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.sec_fifth} container`}>
        <div className={`${styles.review_holder} cmargin`}>
          <div className={styles.patient_reviewdiv}>
            <h4>Patients Says</h4>
            <p>
              Great doctor if you need your family member to get effective
              immediate assistance, emergency treatment or a simple
              consultation.
            </p>
          </div>
          <div className={styles.patient_info}>
            <p>
              " It seems that only fragments of the original text remain in the
              Lorem Ipsum texts used today. The most well-known dummy text is
              the Lorem Ipsum, which is said to have originated in the 16th
              century. " - Thomas Israel C.E.O " The advantage of its Latin
              origin and the relative meaninglessness of Lorum Ipsum is that the
              text does not attract attention to itself or distract the viewers
              attention from the layout. "
            </p>
            <Image
              src="/Images/chick.jpg"
              height={65}
              width={65}
              alt="loading.."
            />

            <span className={styles.rating_Stars}> ★★★★☆</span>
            <h3>Karvi Singh</h3>
          </div>
        </div>
      </section>

      <section className={`${styles.sec_sixth} container`}>
        <div className={styles.headline_container}>
          <span className={styles.span_news}>Read News</span>
          <h4>Latest News & Blogs</h4>
          <p>
            Great doctor if you need your family member to get effective
            immediate assistance, emergency treatment or a simple consultation.
          </p>
        </div>

        <div className={`${styles.cards_container} cmargin`}>
          {news?.map((item, index) => (
            <div className={styles.card_hold} key={index}>
              <div>
                <Image
                  src={item.img}
                  width={350}
                  height={200}
                  alt="loading.."
                />
              </div>
              <div className={styles.brief_content}>
                <ul>
                  <li>
                    <SlCalender className={styles.upper_icon} /> {item.date}
                  </li>
                  <li>
                    <CiClock2 className={styles.upper_icon} />
                    {item.time}
                  </li>
                </ul>
                <h4>{item.description}</h4>
                <div className={styles.buttons_div}>
                  <div className={styles.social_icons}>
                    <div>
                      <span className={styles.like_div}>
                        <FcLike />
                        {item.likes}
                      </span>
                    </div>
                    <div>
                      <span className={styles.comment_div}>
                        <FcComments />
                        {item.comment}
                      </span>
                    </div>
                  </div>
                  <div className={styles.read_button}>
                    <button>Read more →</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={`${styles.brands} container `}>
        <div className={`${styles.brand_logos} cmargin`}>
          <Image src="/Images/brand1.png" width={125} height={25} alt="brand" />
          <Image src="/Images/brand2.jpg" width={125} height={25} alt="brand" />
          <Image src="/Images/brand3.jpg" width={125} height={25} alt="brand" />
          <Image src="/Images/brand4.jpg" width={125} height={25} alt="brand" />
          <Image src="/Images/brand5.jpg" width={125} height={25} alt="brand" />
          <Image src="/Images/brand6.jpg" width={125} height={25} alt="brand" />
        </div>
      </section>
    </>
  );
};

export default HomePageComp;
