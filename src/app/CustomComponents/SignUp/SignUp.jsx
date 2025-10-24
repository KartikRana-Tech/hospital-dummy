"use client";
import { useState } from "react";
import styles from "./SignUp.module.scss";
import { FaFacebookF } from "react-icons/fa";
import { SlSocialGoogle } from "react-icons/sl";
import { registerUser } from "@/Services/api";
import toast from "react-hot-toast";
import { FaEyeSlash } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import Link from "next/link";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    terms: false,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [passError, setPassError] = useState();
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "password") {
      if (value.length > 0 && value.length < 8) {
        setPassError("Password must be at least 8 characters");
      } else {
        setPassError("");
      }
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.terms) {
      toast.error("You must accept the agreement & policies.");
      return;
    }

    if (formData.password.length > 8) {
      toast.error("Password must contain 8 characters");
      return;
    }

    setLoading(true);

    try {
      const apiData = {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        password: formData.password,
        role: "patient",
      };
      const result = await registerUser(apiData);
      console.log(result, "resulttt");

      if (result.success) {
        toast.success(result?.message || "User created successfully");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          password: "",
          terms: false,
        });
      } else {
        toast.error(result?.message || "Signup failed");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || toast.error("Something went wrong")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.login_parent}>
      <div className={styles.outter_main}>
        <div className={styles.signup_div}>
          <h4>Sign Up</h4>
          <div className={styles.form_div}>
            <form onSubmit={handleSubmit}>
              <div className={styles.twoInputs}>
                <div className={styles.inputHere}>
                  <label>First name :</label>
                  <input
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    type="text"
                    placeholder="First Name"
                  />
                </div>
                <div className={styles.inputHere}>
                  <label>Last name :</label>
                  <input
                    name="lastName"
                    value={formData.lastName}
                    type="text"
                    onChange={handleChange}
                    required
                    placeholder="Last Name"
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
              <div className={styles.inputPass}>
                <label>Password</label>
                <div className={styles.showPasscode}>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    placeholder="Password"
                    onChange={handleChange}
                    required
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className={styles.eye}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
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
                Already have an account ?<Link href="/login">Login</Link>
              </h4>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
