import React from "react";
import styles from "./Review.module.scss";
import Image from "next/image";
const Patientreview = () => {
  const testimonials = [
    {
      id: 1,
      name: "Thomas Israel",
      role: "C.E.O",
      quote:
        "It seems that only melodies in order to have a ready-made text to sing with the melody of the original Lorem Ipsum.",
      image: "https://randomuser.me/api/portraits/men/11.jpg",
      rating: "★★★★★",
    },
    {
      id: 2,
      name: "Sophia Martinez",
      role: "Marketing Head",
      quote:
        "Working with this team has been an absolute pleasure. They understood our needs and delivered beyond expectations.",
      image: "https://randomuser.me/api/portraits/women/22.jpg",
      rating: "★★★★",
    },
    {
      id: 3,
      name: "Ethan Johnson",
      role: "Software Engineer",
      quote:
        "The service provided was top-notch, and I would recommend it to anyone looking for quality and reliability.",
      image: "https://randomuser.me/api/portraits/men/33.jpg",
      rating: "★★",
    },
    {
      id: 4,
      name: "Olivia Brown",
      role: "UI/UX Designer",
      quote:
        "They brought our vision to life with a modern and intuitive design. Truly professional work.",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: "★★★★",
    },
    {
      id: 5,
      name: "Daniel Kim",
      role: "Project Manager",
      quote:
        "The level of communication and transparency throughout the project was excellent.",
      image: "https://randomuser.me/api/portraits/men/55.jpg",
      rating: "★★★★",
    },
    {
      id: 6,
      name: "Emma Wilson",
      role: "Content Strategist",
      quote:
        "Their approach to content was creative and effective. Our engagement rates improved drastically.",
      image: "https://randomuser.me/api/portraits/women/66.jpg",
      rating: "★★★★★",
    },
    {
      id: 7,
      name: "Liam Davis",
      role: "Business Analyst",
      quote:
        "Very detail-oriented and analytical. Helped us optimize processes and save costs.",
      image: "https://randomuser.me/api/portraits/men/77.jpg",
      rating: "★★★★",
    },
    {
      id: 8,
      name: "Ava Taylor",
      role: "HR Manager",
      quote:
        "Their solutions for employee engagement were both innovative and practical.",
      image: "https://randomuser.me/api/portraits/women/88.jpg",
      rating: "★★",
    },
    {
      id: 9,
      name: "Noah Clark",
      role: "Tech Lead",
      quote:
        "Strong technical expertise combined with excellent teamwork. They delivered on time.",
      image: "https://randomuser.me/api/portraits/men/99.jpg",
      rating: 5,
    },
    {
      id: 10,
      name: "Isabella Lopez",
      role: "Entrepreneur",
      quote:
        "They turned our idea into a successful business model. Couldn’t have asked for a better partner.",
      image: "https://randomuser.me/api/portraits/women/12.jpg",
      rating: "★★",
    },
  ];

  return (
    <div className={styles.main_holder}>
        <h2>Patients review</h2>
      <div className={styles.review_holder}>
        {testimonials?.map((item, index) => (
          <div key={index} className={styles.card_holder}>
            <div className={styles.review_img}>
              <Image src={item.image} width={65} height={65} alt="loading.." />
            </div>
            <h6>
              {item.name}
              <span className={styles.patient_role}>{item.role}</span>
            </h6>
            <p>{item.quote}</p>
            <span className={styles.rating_Star}>{item.rating}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Patientreview;
