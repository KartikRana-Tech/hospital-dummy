"use client";
import styles from "./Patient.module.scss";
import { FaFacebookF } from "react-icons/fa";
import { SlSocialGoogle } from "react-icons/sl";
import Link from "next/link";
import { useState } from "react";
import { registerPatient } from "@/Services/api";
import toast from "react-hot-toast";
import api from "@/lib/axios";

const Patient = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dateOfBirth: "",
    gender: "",
    terms: false,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.terms) {
      toast.error("You must accept the agreement & policies");
      return;
    }

    try {
      // const apiData = {
      //   name: `${formData.firstName} ${formData.lastName}`,
      //   email: formData.email,
      //   dateOfBirth: formData.dateOfBirth,
      //   gender: formData.gender,
      // };

      const result = await registerPatient({
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
      });

      console.log(result, "fsdfsdfds");

      if (result.success) {
        toast.success(result?.message);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          dateOfBirth: "",
          gender: "",
          terms: false,
        });
      } else {
        toast.error(result?.message);
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          toast.error("Something seriously wrong")
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className={styles.login_parent}>
      <div className={styles.outter_main}>
        <div className={styles.signup_div}>
          <h4>Create Account </h4>
          <div className={styles.form_div}>
            <form onSubmit={handleSubmit}>
              <div className={styles.twoInputs}>
                <div className={styles.inputHere}>
                  <label>First name :</label>
                  <input
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    type="text"
                    placeholder="First Name"
                    required
                  />
                </div>
                <div className={styles.inputHere}>
                  <label>Last name :</label>
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={formData.lastName}
                    name="lastName"
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className={styles.inputPass}>
                <label>Your email:</label>
                <input
                  type="text"
                  placeholder="Email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.flex}>
                <div className={styles.dob}>
                  <label>Date of birth :</label>

                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className={styles.gender}>
                  <label>Gender :</label>
                  <select>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Others</option>
                  </select>
                </div>
              </div>
              <div className={styles.terms}>
                <input
                  name="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                  type="checkbox"
                />
                <h5>I Accept the Terms & Conditions</h5>
              </div>
              <button type="submit" disabled={loading}>
                {loading ? "Signing up .." : "Register"}
              </button>
              {/* {message && toast.success("User created successfully")} */}
              <h6>or</h6>
              <div className={styles.social_login}>
                <button type="button">
                  <FaFacebookF />
                  Facebook
                </button>
                <button type="button">
                  <SlSocialGoogle /> Google
                </button>
              </div>
              <h4>
                Already have an account ?<Link href="">Login</Link>
              </h4>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Patient;
