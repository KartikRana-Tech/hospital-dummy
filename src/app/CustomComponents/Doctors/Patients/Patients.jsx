import React from "react";
import styles from "./Patients.module.scss";
import Image from "next/image";
import { IoIosMore } from "react-icons/io";
const Patients = () => {
  const patients = [
    {
      id: "#d0001",
      name: "Melissa Hibner",
      gender: "Female",
      age: "25 Year",
      country: "USA",
      diagnosis: "Heart Attack",
      image: "https://randomuser.me/api/portraits/women/32.jpg",
    },
    {
      id: "#d0002",
      name: "James Carter",
      gender: "Male",
      age: "40 Year",
      country: "Canada",
      diagnosis: "Diabetes",
      image: "https://randomuser.me/api/portraits/men/41.jpg",
    },
    {
      id: "#d0003",
      name: "Sophia Lee",
      gender: "Female",
      age: "30 Year",
      country: "UK",
      diagnosis: "Asthma",
      image: "https://randomuser.me/api/portraits/women/45.jpg",
    },
    {
      id: "#d0004",
      name: "Daniel Kim",
      gender: "Male",
      age: "28 Year",
      country: "South Korea",
      diagnosis: "Fracture",
      image: "https://randomuser.me/api/portraits/men/28.jpg",
    },
    {
      id: "#d0005",
      name: "Olivia Martin",
      gender: "Female",
      age: "35 Year",
      country: "Australia",
      diagnosis: "Migraine",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      id: "#d0006",
      name: "Ethan Johnson",
      gender: "Male",
      age: "50 Year",
      country: "USA",
      diagnosis: "Arthritis",
      image: "https://randomuser.me/api/portraits/men/50.jpg",
    },
    {
      id: "#d0007",
      name: "Ava Gonzalez",
      gender: "Female",
      age: "22 Year",
      country: "Spain",
      diagnosis: "Flu",
      image: "https://randomuser.me/api/portraits/women/21.jpg",
    },
    {
      id: "#d0008",
      name: "Michael Brown",
      gender: "Male",
      age: "60 Year",
      country: "Germany",
      diagnosis: "Hypertension",
      image: "https://randomuser.me/api/portraits/men/60.jpg",
    },
    {
      id: "#d0009",
      name: "Emma Wilson",
      gender: "Female",
      age: "27 Year",
      country: "France",
      diagnosis: "Allergy",
      image: "https://randomuser.me/api/portraits/women/27.jpg",
    },
    {
      id: "#d0010",
      name: "Liam Davis",
      gender: "Male",
      age: "45 Year",
      country: "India",
      diagnosis: "Kidney Stones",
      image: "https://randomuser.me/api/portraits/men/44.jpg",
    },
  ];

  return (
    <div className={styles.main_parent}>
      <div className={styles.patient_card}>
        {patients?.map((item, index) => (
          <div key={index} className={styles.card_hold}>
            <div className={styles.patient_img}>
              <Image src={item.image} height={80} width={80} alt="loading.." />

              <div className={styles.more_btn}>
                <button>
                  <IoIosMore />
                </button>
              </div>
            </div>
            <div className={styles.patient_bio}>
              <span className={styles.patient_name}>{item.name}</span>
              <span className={styles.span_id}>{item.id}</span>
            </div>
            <p>
              Gender: <span className={styles.span_item}>{item.gender}</span>
            </p>
            <p>
              Age :<span className={styles.span_item}>{item.age}</span>
            </p>
            <p>
              Country :<span className={styles.span_item}> {item.country}</span>
            </p>
            <p>
              Diagnosis :
              <span className={styles.span_item}>{item.diagnosis}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Patients;
