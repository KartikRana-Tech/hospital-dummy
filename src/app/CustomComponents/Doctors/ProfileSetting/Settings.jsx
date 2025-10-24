"use client";
import React, { useEffect, useState } from "react";
import styles from "./Settings.module.scss";
import Image from "next/image";
import { checkAuth } from "@/Services/api";
const Settings = () => {
  const [user, setUser] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await checkAuth();

        if (data?.user) {
          setUser(data.user);
        }
      } catch (error) {
        console.log("Error fetching user data");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) return <p>Loading...</p>;
  return (
    <>
      {user ? (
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
                  For best results, use an image at least 256px by 256px in
                  either .jpg or .png format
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
                <input
                  placeholder="First Name :"
                  type="text"
                  value={user.name}
                  readOnly
                />
              </div>
              <div className={styles.input_field}>
                <label>Last Name</label>
                <input
                  type="text"
                  placeholder="Last Name"
                  value={user.name}
                  readOnly
                />
              </div>

              <div className={styles.input_field}>
                <label>Your Email</label>
                <input
                  type="text"
                  placeholder="Your Email"
                  value={user.email}
                  readOnly
                />
              </div>
              <div className={styles.input_field}>
                <label>Token no.</label>
                <input placeholder="Token no." value={user.verificationToken} />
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
      ) : (
        <p>No user data found</p>
      )}
    </>
  );
};

export default Settings;
