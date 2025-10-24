"use client";
import React from "react";
import {
  Cell,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
  Legend,
} from "recharts";

import { FaDroplet } from "react-icons/fa6";
import styles from "./Dashboard.module.scss";
import { PiHeartbeatFill } from "react-icons/pi";
import { FaTachometerAlt } from "react-icons/fa";
import { FaStethoscope } from "react-icons/fa";
import { FaVirusCovid } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
import { MdOutlineMoreHoriz } from "react-icons/md";
import { MdOutlineWatchLater } from "react-icons/md";
import { IoSend } from "react-icons/io5";
import { GrEmoji } from "react-icons/gr";
import { IoMdAdd } from "react-icons/io";
import { SlCalender } from "react-icons/sl";
import { FaPaperPlane } from "react-icons/fa";
import { IoMdMailUnread } from "react-icons/io";
import { GiTimeTrap } from "react-icons/gi";
import { CiHeart } from "react-icons/ci";
import { GiKneeCap } from "react-icons/gi";
import { FaMicroscope } from "react-icons/fa";
import { FcApproval } from "react-icons/fc";
import { FaEye } from "react-icons/fa";
import { MdOutlineHealthAndSafety } from "react-icons/md";

import Image from "next/image";
import { IoIosMore } from "react-icons/io";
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
    icon: <GiKneeCap />,
    title: "Cardiogram",
    status: "Full bill paid",
    statusIcon: <FcApproval />,
  },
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
const reports = [
  { title: "Treatment report", progress: 84 },
  { title: "State of being report", progress: 19 },
  { title: "Health department report", progress: 55 },
  { title: "Questionnaire", progress: 72 },
  { title: "Covid-19 report", progress: 27 },
  { title: "Blood pressure report", progress: 80 },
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
  {
    icon: <GiKneeCap />,
    title: "Physiotherapy",
    doctor: "Dr. Nisha P.",
    date: "15 Sep",
  },
];
const Dashboard = () => {
  const percentage = 93;
  const sugar = 56;
  const data = [
    { name: "Filled", value: percentage },
    { name: "Remaining", value: 100 - percentage },
    { level: { sugar } },
  ];

  const COLORS = ["#3b82f6", "#e6e6e6"];

  const lineChartData = [
    {
      name: "Page A",

      pv: 10,
    },
    {
      name: "Page B",
      pv: 25,
    },
    {
      name: "Page C",
      pv: 30,
    },
    {
      name: "Page D",
      pv: 54,
    },
    {
      name: "Page E",
      pv: 45,
    },
    {
      name: "Page F",
      pv: 39,
    },
    {
      name: "Page G",
      pv: 15,
    },
  ];

  return (
    <div className={styles.parent_container}>
      <div className={styles.section_container}>
        <div className={styles.patient_sidebar}>
          <div className={styles.sidebar_outter}>
            <div className={styles.img_icon}>
              <Image
                src="/Images/doctortwo.jpg"
                width={80}
                height={80}
                alt="loading.."
              />
              <div className={styles.img_info}>
                <h5>Kritagya Singh </h5>
                <p>27 Years old</p>
              </div>
            </div>
            <div className={styles.health_status}>Healthy</div>
            <div className={styles.patient_info}>
              <div className={styles.info_brief}>
                Blood
                <p>B+</p>
              </div>
              <div className={styles.info_brief}>
                Height
                <p>175cm</p>
              </div>
              <div className={styles.info_brief}>
                Weight
                <p>59kg</p>
              </div>
            </div>
            <div className={styles.doctors_icon}>
              <h6>Doctors :</h6>
              <div className={styles.all_images}>
                <Image
                  src="/Images/doctorfour.jpg"
                  height={45}
                  width={45}
                  alt="loading.."
                />

                <Image
                  src="/Images/doctortwo.jpg"
                  height={45}
                  width={45}
                  alt="loading.."
                />
                <Image
                  src="/Images/person3.jpg"
                  height={45}
                  width={45}
                  alt="loading.."
                />
                <Image
                  src="/Images/person1.jpg"
                  height={45}
                  width={45}
                  alt="loading.."
                />
                <Image
                  src="/Images/chick.jpg"
                  height={45}
                  width={45}
                  alt="loading.."
                />
              </div>
            </div>
            <div className={styles.payments_div}>
              <h6>Payments :</h6>
              <div className={styles.payment_icons}>
                <Image
                  src="https://img.icons8.com/color/48/visa.png"
                  alt="Visa"
                  height={45}
                  width={45}
                />
                <div className={styles.card_info}>
                  <span className={styles.card_id}>Mastercard ----/4584</span>
                  <p>Expires 12/29</p>
                </div>
              </div>
              <div className={styles.payment_icons}>
                <Image
                  height={45}
                  width={45}
                  src="https://img.icons8.com/color/48/mastercard.png"
                  alt="Mastercard"
                />
                <div className={styles.card_info}>
                  <span className={styles.card_id}>Mastercard ----/4584</span>
                  <p>Expires 12/29</p>
                </div>
              </div>

              <div className={styles.payment_icons}>
                <Image
                  height={45}
                  width={45}
                  src="https://img.icons8.com/color/48/discover.png"
                  alt="Discover"
                />
                <div className={styles.card_info}>
                  <span className={styles.card_id}>Dsicover ****/1974</span>
                  <p>Expires 03/28</p>
                </div>
              </div>
              <div className={styles.payment_icons}>
                <Image
                  height={45}
                  width={45}
                  src="https://img.icons8.com/color/48/diners-club.png"
                  alt="Diners Club"
                />
                <div className={styles.card_info}>
                  <span className={styles.card_id}>American ****/7614</span>
                  <p>Expires 03/28</p>
                </div>
              </div>
            </div>
            <div className={styles.view_btn}>
              <button>View Profile</button>
            </div>
          </div>
        </div>

        {/* right Dashboard*/}
        <div className={styles.right_section}>
          <div className={styles.outter_main}>
            <div className={styles.first_graphdiv}>
              <div className={styles.water_box}>
                <div className={styles.card}>
                  <div className={styles.header}>
                    <div>
                      <span className={styles.title}>Water</span>
                      <span className={styles.badge}>93%</span>
                    </div>
                    <span className={styles.waterdrop}>
                      <FaDroplet />
                    </span>
                  </div>

                  <div className={styles.chartWrapper}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={data}
                          innerRadius={70}
                          outerRadius={80}
                          startAngle={90}
                          endAngle={-270}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index]} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className={styles.centerText}>93%</div>
                  </div>
                </div>
              </div>
              <div className={styles.haemoglobin_box}>
                <div className={styles.card}>
                  <div className={styles.header}>
                    <span className={styles.title}>Haemoglobin</span>
                    <span className={styles.badge}>19.5 g/dL</span>
                  </div>
                  <div>
                    <ResponsiveContainer width="100%" height={140}>
                      <LineChart width={300} height={100} data={lineChartData}>
                        <Line
                          type="monotone"
                          dataKey="pv"
                          stroke="#53c797 "
                          strokeWidth={2}
                          dot={false}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#ffffff",
                            border: "none",
                            borderRadius: "8px",
                            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                            padding: "6px 10px",
                          }}
                          labelStyle={{ display: "none" }}
                          formatter={(value) => [`${value}`]}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.second_graphdiv}>
              <div className={styles.heartbeat_box}>
                <div className={styles.card}>
                  <div className={styles.header}>
                    <span className={styles.title}>Heartbeat</span>
                    <span className={styles.badge}>80 bpm</span>
                    <span className={styles.icon}>❤️</span>
                  </div>
                  <div>
                    <ResponsiveContainer width="100%" height={140}>
                      <LineChart width={300} height={140} data={lineChartData}>
                        <Line
                          type="monotone"
                          dataKey="pv"
                          stroke="#F0735A"
                          strokeWidth={2}
                          dot={false}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#ffffff",
                            border: "none",
                            borderRadius: "8px",
                            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                            padding: "6px 10px",
                          }}
                          labelStyle={{ display: "none" }}
                          formatter={(value) => [`${value}`]}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
              <div className={styles.sugar_box}>
                <div className={styles.card}>
                  <div className={styles.header}>
                    <div>
                      <span className={styles.title}>Sugar levels</span>
                      <span className={styles.badge}>90 mg/dL</span>
                    </div>
                    <span className={styles.waterdrop}>
                      <FaTachometerAlt />
                    </span>
                  </div>

                  <div className={styles.chartWrapper}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={data}
                          innerRadius={70}
                          outerRadius={80}
                          startAngle={90}
                          endAngle={-270}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {data.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={index === 0 ? "#f1b561" : "#e6e6e6"}
                            />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className={styles.centerText}>53%</div>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.thirdrow_div}>
              <div className={styles.appointment_data}>
                <div className={styles.heading_data}>
                  <h6>Doctor's Appointment</h6>

                  <button>
                    <IoIosMore />
                  </button>
                </div>
                <div className={styles.iinput}>
                  <input type="text" placeholder="Select date :" />
                </div>
                <div className={styles.list_drawer}>
                  {appointments?.map((item, index) => (
                    <div className={styles.card_holder} key={index}>
                      <div className={styles.data_drawer}>
                        {item.icon}
                        <div className={styles.information}>
                          <h6>{item.title}</h6>
                          <p>{item.doctor}</p>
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

                  <button>
                    <IoIosMore />
                  </button>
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
          <div className={styles.column_two}>
            <div className={styles.right_box}>
              <div className={styles.opened_chat}>
                <div className={styles.heading_box}>
                  <div className={styles.left_side}>
                    <Image
                      src="/Images/doctorperfect.png"
                      height={45}
                      width={45}
                      alt="loading.."
                    />
                    <div className={styles.dr_name}>
                      <h3>Doctor Singham</h3>
                      <p>
                        <span className={styles.active_btn}></span> Online
                      </p>
                    </div>
                  </div>
                  <div className={styles.more_btn}>
                    <button className={styles.search_lens}>
                      <IoSearch />
                    </button>
                    <button className={styles.more_option}>
                      <MdOutlineMoreHoriz />
                    </button>
                  </div>
                </div>
              </div>
              <div className={styles.chat_spot}>
                <div className={styles.reciever_side}>
                  <Image
                    src="/Images/doctorperfect.png"
                    alt="loading.."
                    height={45}
                    width={45}
                  />
                  <div className={styles.reciever_bio}>
                    <p>Hey Calvin</p>
                    <h4>
                      <MdOutlineWatchLater />
                      59 minutes ago
                    </h4>
                  </div>
                </div>
                <div className={styles.sender_side}>
                  <Image
                    src="/Images/person6.jpg"
                    alt="loading.."
                    height={45}
                    width={45}
                  />
                  <div className={styles.reciever_bio}>
                    <p>Hello , how can i help you ?</p>
                    <h4>
                      <MdOutlineWatchLater />
                      39 minutes ago
                    </h4>
                  </div>
                </div>
                <div className={styles.reciever_side}>
                  <Image
                    src="/Images/doctorperfect.png"
                    alt="loading.."
                    height={45}
                    width={45}
                  />
                  <div className={styles.reciever_bio}>
                    <p>Hope you re doing well ...</p>

                    <h4>
                      <MdOutlineWatchLater />6 minutes ago
                    </h4>
                  </div>
                </div>
                <div className={styles.sender_side}>
                  <Image
                    src="/Images/person6.jpg"
                    alt="loading.."
                    height={45}
                    width={45}
                  />
                  <div className={styles.reciever_bio}>
                    <p>I am good, thanks for asking.</p>
                    <h4>
                      <MdOutlineWatchLater />9 minutes ago
                    </h4>
                  </div>
                </div>
                <div className={styles.reciever_side}>
                  <Image
                    src="/Images/doctorperfect.png"
                    alt="loading.."
                    height={45}
                    width={45}
                  />
                  <div className={styles.reciever_bio}>
                    <p>Interested to know more about your ...</p>

                    <p>Services.!</p>
                    <h4>
                      <MdOutlineWatchLater />2 minutes ago
                    </h4>
                  </div>
                </div>
                <div className={styles.sender_side}>
                  <Image
                    src="/Images/person6.jpg"
                    alt="loading.."
                    height={45}
                    width={45}
                  />
                  <div className={styles.reciever_bio}>
                    <p>
                      Sure, come to my office to know <br /> more about services
                      we provide..
                    </p>
                    <p>Or visit our website.</p>
                    <h4>
                      <MdOutlineWatchLater />9 minutes ago
                    </h4>
                  </div>
                </div>
                <div className={styles.reciever_side}>
                  <Image
                    src="/Images/doctorperfect.png"
                    alt="loading.."
                    height={45}
                    width={45}
                  />
                  <div className={styles.reciever_bio}>
                    <p>Sure...</p>

                    <p>Thanks..!</p>
                    <h4>
                      <MdOutlineWatchLater />
                      now
                    </h4>
                  </div>
                </div>
                <div className={styles.sender_side}>
                  <Image
                    src="/Images/person6.jpg"
                    alt="loading.."
                    height={45}
                    width={45}
                  />
                  <div className={styles.reciever_bio}>
                    <p>
                      Also if you want to book personal appointment,
                      <br /> you can visit our official app in playstore.
                    </p>
                    <h4>
                      <MdOutlineWatchLater />9 minutes ago
                    </h4>
                  </div>
                </div>
                <div className={styles.reciever_side}>
                  <Image
                    src="/Images/doctorperfect.png"
                    alt="loading.."
                    height={45}
                    width={45}
                  />
                  <div className={styles.reciever_bio}>
                    <p>Tell me more about of your hospitality.</p>
                    <p>Professions ,services cost.</p>
                    <h4>
                      <MdOutlineWatchLater />
                      27 minutes ago
                    </h4>
                  </div>
                </div>
                <div className={styles.sender_side}>
                  <Image
                    src="/Images/person6.jpg"
                    alt="loading.."
                    height={45}
                    width={45}
                  />
                  <div className={styles.reciever_bio}>
                    <p>Busy now , see you soon!</p>
                    <h4>
                      <MdOutlineWatchLater />
                      43 minutes ago
                    </h4>
                  </div>
                </div>
              </div>
              <div className={styles.message_type}>
                <input type="text" placeholder="Enter message" />
                <div className={styles.buttons_holder}>
                  <button>
                    <IoSend />
                  </button>
                  <button>
                    <GrEmoji />
                  </button>
                  <button>
                    <IoMdAdd />
                  </button>
                </div>
              </div>
            </div>
            <div className={styles.monthly_chart}>
              <div className={styles.chart_holder}>
                <h6>Monthly Reports</h6>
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
            </div>

            <div className={styles.fliers_div}>
              <h6>Contact</h6>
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
      </div>
    </div>
  );
};

export default Dashboard;
