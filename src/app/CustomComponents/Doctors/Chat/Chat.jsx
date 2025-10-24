import React from "react";
import styles from "./Chat.module.scss";
import Image from "next/image";
import { IoSearch } from "react-icons/io5";
import { MdOutlineMoreHoriz } from "react-icons/md";
import { MdOutlineWatchLater } from "react-icons/md";
import { IoSend } from "react-icons/io5";
import { GrEmoji } from "react-icons/gr";
import { IoMdAdd } from "react-icons/io";

const Chat = () => {
  const contacts = [
    {
      id: 1,
      name: "Melissa",
      message: "Good Afternoon",
      time: "3 Hours",
      status: "online",
      avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    },
    {
      id: 2,
      name: "Dr. Elsie",
      message: "Good Morning sir",
      time: "1 Hours",
      status: "online",
      avatar: "https://randomuser.me/api/portraits/men/22.jpg",
    },
    {
      id: 3,
      name: "Jerry",
      message: " Appointment soon.",
      time: "6 Hours",
      status: "online",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 4,
      name: "Dr. Louis",
      message: "Hii",
      time: "1 Day",
      status: "offline",
      avatar: "https://randomuser.me/api/portraits/women/42.jpg",
    },
    {
      id: 5,
      name: "Randall",
      message: "Hello Sir",
      time: "2 Days",
      status: "offline",
      avatar: "https://randomuser.me/api/portraits/men/52.jpg",
    },
    {
      id: 6,
      name: "Mary",
      message: "See you tomorrow!",
      time: "3 Days",
      status: "offline",
      avatar: "https://randomuser.me/api/portraits/women/62.jpg",
    },
    {
      id: 7,
      name: "Samuel",
      message: "Thanks for update.",
      time: "5 Hours",
      status: "online",
      avatar: "https://randomuser.me/api/portraits/men/72.jpg",
    },
    {
      id: 8,
      name: "Sophia",
      message: " send reports?",
      time: "8 Hours",
      status: "online",
      avatar: "https://randomuser.me/api/portraits/women/82.jpg",
    },
    {
      id: 9,
      name: "Michael",
      message: "Got it, thanks.",
      time: "12 Hours",
      status: "offline",
      avatar: "https://randomuser.me/api/portraits/men/92.jpg",
    },
    {
      id: 10,
      name: "Anna",
      message: "See you in clinic.",
      time: "22 Hours",
      status: "online",
      avatar: "https://randomuser.me/api/portraits/women/11.jpg",
    },
    {
      id: 11,
      name: "David",
      message: "All set.",
      time: "2 Days",
      status: "offline",
      avatar: "https://randomuser.me/api/portraits/men/21.jpg",
    },
    {
      id: 12,
      name: "Olivia",
      message: "Let’s catch up soon.",
      time: "4 Days",
      status: "offline",
      avatar: "https://randomuser.me/api/portraits/women/31.jpg",
    },
    {
      id: 13,
      name: "Chris",
      message: "I have sent the files.",
      time: "5 Days",
      status: "offline",
      avatar: "https://randomuser.me/api/portraits/men/41.jpg",
    },
  ];

  return (
    <>
      <div className={styles.parent_container}>
        <div className={styles.left_box}>
          <div className={styles.my_profile}>
            <div className={styles.profile_bio}>
              <Image
                src="/Images/drpetroskie.jpg"
                alt="loading.."
                height={80}
                width={80}
              />
              <h5>Dr.Petroskie Singham</h5>
              <p>All-rounder</p>
            </div>
          </div>
          <div className={styles.chat_box}>
            <div className={styles.person_chat}>
              {contacts?.map((item, index) => (
                <div key={index} className={styles.chat_div}>
                  <div className={styles.image_bio}>
                    <Image
                      src={item.avatar}
                      height={45}
                      width={45}
                      alt="loading.."
                    />
                    <div className={styles.person_info}>
                      <h6>{item.name}</h6>
                      <p>{item.message}</p>
                    </div>
                  </div>
                  <span className={styles.time_ago}>{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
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
                  Sure, come to my office to know <br /> more about services we
                  provide..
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
      </div>
    </>
  );
};

export default Chat;
