"use client";
import styles from "./Login.module.scss";
import Image from "next/image";
import { FaFacebookF } from "react-icons/fa";
import { SlSocialGoogle } from "react-icons/sl";
import { loginUser } from "@/Services/api";
import toast from "react-hot-toast";
import { useState } from "react";
import Link from "next/link";
import api from "@/lib/axios";
const Login = () => {
  // const [passError, setPassError] = useState("");
  // const [formData, setFormData] = useState({
  //   email: "",
  //   password: "",
  // });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", { email, password });
      toast.success("Login successfull");
    } catch (err) {
      toast.error("Login failed");
    }
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     const apiData = {
  //       email: formData.email,
  //       password: formData.password,
  //     };
  //     const output = await loginUser(apiData);
  //     console.log(output, "output");
  //     if (output.success) {
  //       toast.success(output?.message || "Login successful ");
  //       setFormData({ email: "", password: "" });
  //     } else {
  //       toast.error(output?.message || "Invalid credentials ");
  //     }
  //   } catch (error) {
  //     toast.error(error.response?.data?.message || "Something went wrong");
  //   }
  // };

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setFormData((prev) => ({
  //     ...prev,
  //     [name]: value,
  //   }));

  //   if (name === "passcode") {
  //     if (value.length > 0 && value.length < 8) {
  //       setPassError("Passcode must be at least 8 characters long ❌");
  //     } else {
  //       setPassError("");
  //     }
  //   }
  // };
  return (
    <div className={styles.login_parent}>
      <div className={styles.outter_main}>
        <div className={styles.signup_div}>
          <h4>Log In</h4>
          <div className={styles.form_div}>
            <form onSubmit={handleLogin}>
              <div className={styles.inputCol}>
                <label>Your Email :</label>
                <input
                  onChange={(e) => setEmail(e.target.value)}
                  type="text"
                  placeholder="Email"
                  value={email}
                  required
                />
              </div>
              <div className={styles.inputCol}>
                <label>Password :</label>
                <input
                  type="password"
                  value={password}
                  placeholder="Password"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className={styles.forgot_passcode}>
                <div>
                  <input type="checkbox" />
                  <label>Remember me</label>
                </div>

                <Link href="/doctor/forgot">Forgot password ?</Link>
              </div>
              <button type="submit"> Login</button>
              <h6>or</h6>
              <div className={styles.social_login}>
                <button>
                  <FaFacebookF />
                  Facebook
                </button>
                <button>
                  <SlSocialGoogle /> Google
                </button>
              </div>
              <h4>
                Dont have an account ?<Link href="/signIn">Sign up</Link>
              </h4>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
