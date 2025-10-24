// import axios from "axios";

// const api = axios.create({
//   baseURL: process.env.NEXT_ACTION_NOT_FOUND_HEADER,
//   withCredentials: true,
// });

// export default api;

import axios from "axios";

const api = axios.create({
  baseURL: "https://doc-backend-mern.onrender.com", // replace with your Node backend URL
  withCredentials: true, // ✅ important to send cookies automatically
});

export default api;
