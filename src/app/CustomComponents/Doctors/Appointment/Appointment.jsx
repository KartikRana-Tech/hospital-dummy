import React from "react";
import styles from "./Appointment.module.scss";
import Image from "next/image";
import { FaEye } from "react-icons/fa";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { MdDeleteOutline } from "react-icons/md";
function Appointment() {
  const doctors = [
    {
      id: 1,
      name: "Aarav Sharma",
      age: 45,
      doctor: "Dr. Aarav Sharma",
      gender: "Male",
      department: "Cardiology",
      fees: 1200,
      doctorImage: "https://randomuser.me/api/portraits/men/32.jpg",
      patientName: "Riya Gupta",
      patientImage: "https://randomuser.me/api/portraits/women/12.jpg",
      date: "2025-08-29",
      time: "09:15",
    },
    {
      id: 2,
      name: "Priya Verma",
      age: 38,
      doctor: "Dr. Priya Verma",
      gender: "Female",
      department: "Dermatology",
      fees: 900,
      doctorImage: "https://randomuser.me/api/portraits/women/44.jpg",
      patientName: "Arjun Singh",
      patientImage: "https://randomuser.me/api/portraits/men/14.jpg",
      date: "2025-09-03",
      time: "14:50",
    },
    {
      id: 3,
      name: "Rahul Mehta",
      age: 50,
      doctor: "Dr. Rahul Mehta",
      gender: "Male",
      department: "Neurology",
      fees: 1500,
      doctorImage: "https://randomuser.me/api/portraits/men/12.jpg",
      patientName: "Neha Kapoor",
      patientImage: "https://randomuser.me/api/portraits/women/25.jpg",
      date: "2025-09-07",
      time: "11:05",
    },
    {
      id: 4,
      name: "Sneha Kapoor",
      age: 42,
      doctor: "Dr. Sneha Kapoor",
      gender: "Female",
      department: "Pediatrics",
      fees: 800,
      doctorImage: "https://randomuser.me/api/portraits/women/28.jpg",
      patientName: "Kabir Malhotra",
      patientImage: "https://randomuser.me/api/portraits/men/19.jpg",
      date: "2025-09-10",
      time: "16:40",
    },
    {
      id: 5,
      name: "Vikram Singh",
      age: 47,
      doctor: "Dr. Vikram Singh",
      gender: "Male",
      department: "Orthopedics",
      fees: 1000,
      doctorImage: "https://randomuser.me/api/portraits/men/18.jpg",
      patientName: "Jeet Kaur",
      patientImage: "https://randomuser.me/api/portraits/women/33.jpg",
      date: "2025-08-31",
      time: "10:20",
    },
    {
      id: 6,
      name: "Anjali Nair",
      age: 40,
      doctor: "Dr. Anjali Nair",
      gender: "Female",
      department: "Gynecology",
      fees: 1100,
      doctorImage: "https://randomuser.me/api/portraits/women/65.jpg",
      patientName: "Rohit Sharma",
      patientImage: "https://randomuser.me/api/portraits/men/41.jpg",
      date: "2025-09-06",
      time: "13:55",
    },
    {
      id: 7,
      name: "Rohan Patel",
      age: 36,
      doctor: "Dr. Rohan Patel",
      gender: "Male",
      department: "ENT",
      fees: 700,
      doctorImage: "https://randomuser.me/api/portraits/men/22.jpg",
      patientName: "Ishita Desai",
      patientImage: "https://randomuser.me/api/portraits/women/47.jpg",
      date: "2025-09-01",
      time: "15:35",
    },
    {
      id: 8,
      name: "Meera Joshi",
      age: 44,
      doctor: "Dr. Meera Joshi",
      gender: "Female",
      department: "Ophthalmology",
      fees: 950,
      doctorImage: "https://randomuser.me/api/portraits/women/50.jpg",
      patientName: "Dev Khanna",
      patientImage: "https://randomuser.me/api/portraits/men/35.jpg",
      date: "2025-09-05",
      time: "09:45",
    },
    {
      id: 9,
      name: "Arjun Malhotra",
      age: 52,
      doctor: "Dr. Arjun Malhotra",
      gender: "Male",
      department: "Oncology",
      fees: 1600,
      doctorImage: "https://randomuser.me/api/portraits/men/40.jpg",
      patientName: "Pooja Reddy",
      patientImage: "https://randomuser.me/api/portraits/women/55.jpg",
      date: "2025-09-08",
      time: "17:25",
    },
    {
      id: 10,
      name: "Kavya Desai",
      age: 37,
      doctor: "Dr. Kavya Desai",
      gender: "Female",
      department: "Psychiatry",
      fees: 1200,
      doctorImage: "https://randomuser.me/api/portraits/women/36.jpg",
      patientName: "Aman Verma",
      patientImage: "https://randomuser.me/api/portraits/men/48.jpg",
      date: "2025-09-02",
      time: "12:10",
    },
  ];

  return (
    <div className={styles.main_holder}>
      <div className={styles.sec_parent}>
        <div className={styles.appointment_heading}>
          <div className={styles.heading_holder}>
            <h2>Appointment</h2>
            <div className={styles.buttons_holder}>
              <select>
                <option>Today</option>
                <option>Tomorrow</option>
                <option>Yesterday</option>
              </select>

              <button>Appointment</button>
            </div>
          </div>
        </div>
        <div className={styles.table_container}>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Age </th>
                <th>Gender</th>
                <th>Department</th>
                <th>Date</th>
                <th>Time</th>
                <th>Doctor</th>
                <th>Fees</th>
              </tr>
            </thead>
            <tbody>
              {doctors?.map((item, index) => (
                <tr key={index}>
                  <td>{item.id}</td>
                  <td>
                    <div className={styles.image_div}>
                      <Image
                        src={item.patientImage}
                        alt="loading."
                        height={45}
                        width={45}
                      />
                      {item.patientName}
                    </div>
                  </td>
                  <td>{item.age}</td>
                  <td>{item.gender}</td>
                  <td>{item.department}</td>
                  <td>{item.date}</td>
                  <td>{item.time}</td>
                  <td>
                    <div className={styles.image_div}>
                      <Image
                        src={item.doctorImage}
                        alt="loading."
                        height={55}
                        width={55}
                      />
                      {item.doctor}
                    </div>
                  </td>
                  <td>{item.fees}</td>
                  <td>
                    <div className={styles.function_holder}>
                      <span className={styles.function_icons}>
                        <FaEye />
                      </span>
                      <span className={styles.function_confirm}>
                        <IoCheckmarkCircleOutline />
                      </span>
                      <span className={styles.function_delete}>
                        <MdDeleteOutline />
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Appointment;
