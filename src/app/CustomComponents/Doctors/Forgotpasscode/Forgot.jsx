"use client";
import React, { useState } from "react";
import styles from "./Forgot.module.scss";
import { forgotUser } from "@/Services/api";
import toast from "react-hot-toast";
import Link from "next/link";

const Forgot = () => {
  const [formData, setFormData] = useState({
    email: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault;

    try {
      const apiData = {
        email: formData.email,
      };

      const output = await forgotUser(apiData);
      console.log(output, " is the output");

      if (output.success) {
        toast.success(output?.message || "success what ?");
        setFormData({ email: "" });
      } else {
        toast.error(output?.message || "Something went wrong");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong ");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className={styles.main_parent}>
      <div className={styles.recovery_div}>
        <h4>Recover Account</h4>
        <p>
          Please enter your email address.You will recieve a link to create a
          new password via email.
        </p>
        <label>Email address</label>
        <form>
          <div className={styles.inputWide}>
            <input
              type="text"
              placeholder="Enter Your Email Address"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <button type="button" onClick={handleSubmit}>
              Send
            </button>
          </div>
        </form>
        <h5>
          Remember your password ? <Link href="/signIn">Sign in</Link>
        </h5>
      </div>
    </div>
  );
};

export default Forgot;
