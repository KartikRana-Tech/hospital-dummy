import React from "react";
import styles from "./Dashboard.module.scss";
import SideBar from "../../SideBar/SideBar";
import Image from "next/image";
import { SlCalender } from "react-icons/sl";
import { FaPaperPlane } from "react-icons/fa";
import { IoMdMailUnread } from "react-icons/io";
import { GiTimeTrap } from "react-icons/gi";
import { CiHeart } from "react-icons/ci";
const Dashboard = () => {
  const graph = [
    {
      percentage: "+15%",
      week: "220+ ",
      imagee: "/Images/graph.png",
    },
    {
      percentage: "+15%",
      week: "220+ ",
      imagee: "/Images/graph.png",
    },
    {
      percentage: "+15%",
      week: "220+ ",
      imagee: "/Images/graph.png",
    },
    {
      percentage: "+15%",
      week: "220+ ",
      imagee: "/Images/graph.png",
    },
  ];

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
    {
      icon: <GiTimeTrap />,
      title: "Package expiry",
      text: "Due to its wide spread use as filler text ,so basically",
    },
    {
      icon: <CiHeart />,
      title: "Saved Items",
      text: "Due to its wide spread  skiveef wovnwdsd use as filler text",
    },
  ];

  const customers = [
    {
      photo: "/Images/person1.jpg",
      name: "Yash Sharma",
      booking: "Booking on 13th sep, 2023",
    },
    {
      photo: "/Images/person2.jpg",
      name: "Karvi Pathania",
      booking: "Booking on 23th jan, 2023",
    },
    {
      photo: "/Images/person3.jpg",
      name: "Kiara Amelia",
      booking: "Booking on 34th feb, 2022",
    },
    {
      photo: "/Images/person4.jpg",
      name: "Nepolian Singh",
      booking: "Booking on 10th may, 1940",
    },
    {
      photo: "/Images/person5.jpg",
      name: "Krishee Crista ",
      booking: "Booking on 29th aug, 2013",
    },
  ];

  const appointment = [
    {
      photo: "/Images/person6.jpg",
      name: "Cillian Murphy",
      booking: "Booking on 20th oct, 2021",
    },
    {
      photo: "/Images/person7.jpg",
      name: "Ajay Singh",
      booking: "Booking on 1st may, 1998",
    },
    {
      photo: "/Images/person8.jpg",
      name: "Shivi Singh",
      booking: "Booking on 5th june, 2029",
    },
    {
      photo: "/Images/person9.jpg",
      name: "Ambica Singh",
      booking: "Booking on 13th july, 2020",
    },
    {
      photo: "/Images/person10.jpg",
      name: "Kartika ",
      booking: "Booking on 6th oct, 2004",
    },
  ];
  return (
    <>
      <div className={styles.dady_here}>
        <div className={styles.dash_parent}>
          <div>
            <h2>Dashboard</h2>
          </div>
          <div className={styles.card_item}>
            {graph?.map((item, index) => (
              <div className={styles.history_card} key={index}>
                <div className={styles.details_div}>
                  <h6>
                    Appointment
                    <br />
                    <span className={styles.percentage_span}>
                      {item.percentage}
                    </span>
                  </h6>
                  <p>
                    {item.week}
                    <br />
                    Week
                  </p>
                </div>
                <div className={styles.bar_graph}>
                  <Image
                    src={item.imagee}
                    width={213}
                    height={90}
                    alt="loading.."
                  />
                </div>
              </div>
            ))}
          </div>

          <div className={styles.appointments_all}>
            <div className={styles.latest_div}>
              <div className={styles.latest_heading}>
                <h6>
                  <span className={styles.latest_icon}>
                    <SlCalender />
                  </span>
                  Latest Appointment
                </h6>
                <p>55 Patients</p>
              </div>
              <div className={styles.latest_holder}>
                {customers?.map((item, index) => (
                  <div className={styles.customer_card} key={index}>
                    <div className={styles.customer_photo}>
                      <Image
                        src={item.photo}
                        width={45}
                        height={45}
                        alt="loading.."
                      />
                    </div>
                    <div className={styles.booking_name}>
                      <h6>{item.name}</h6>
                      <p>{item.booking}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.latest_div}>
              <div className={styles.latest_heading}>
                <h6>
                  <span className={styles.latest_icon}>
                    <SlCalender />
                  </span>
                  Upcoming Appointment
                </h6>
                <p>55 Patients</p>
              </div>
              <div className={styles.latest_holder}>
                {appointment?.map((item, index) => (
                  <div className={styles.customer_card} key={index}>
                    <div className={styles.customer_photo}>
                      <Image
                        src={item.photo}
                        width={45}
                        height={45}
                        alt="loading.."
                      />
                    </div>
                    <div className={styles.booking_name}>
                      <h6>{item.name}</h6>
                      <p>{item.booking}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.review_div}>
              <div className={styles.heading_main}>
                <h6>Patient's Review</h6>
              </div>
              <div className={styles.review_content}>
                <p>
                  Its been a very long and lazy day,laziness seems very
                  likely.The truth is beautifull & easy roads leads to hell and
                  tough , hard roads leads to heaven .Evevrything we do is done
                  by our own choice.
                </p>
                <div className={styles.patient_bio}>
                  <div className={styles.patient_selfie}>
                    <Image
                      src="/Images/chick.jpg"
                      width={65}
                      height={65}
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
      </div>
    </>
  );
};

export default Dashboard;
