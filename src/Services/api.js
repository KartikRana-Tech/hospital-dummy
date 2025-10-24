import toast from "react-hot-toast";
const BASE_URL = process.env.NEXT_PUBLIC_APP_BASE_URL;
import api from "@/lib/axios";

export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${BASE_URL}/api/v1/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie:
          "token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7Il9pZCI6IjY4ZjMxNjM3NmNhNDI4ZGU4Njg2ZmE2NiIsIm5hbWUiOiJrYXJ0aWsiLCJlbWFpbCI6ImthcnRpa0BnbWFpbC5jb20iLCJwYXNzd29yZCI6IiQyYSQxMCRyUVZuMkUyRTEuOWNuTU5uRlNPcFRPd2tpVkxKdDFmSVc4TE1MT0hMSWxLSFJOMW9mNHk5bSIsInJvbGUiOiJhZG1pbiIsInN0YXR1cyI6dHJ1ZSwidmVyaWZpY2F0aW9uVG9rZW4iOiIyMjk0NzkiLCJ2ZXJpZmljYXRpb25Ub2tlbkV4cGlyZXNBdCI6IjIwMjUtMTAtMTlUMDQ6MjM6MTkuNDY5WiIsImlzVmVyaWZpZWQiOmZhbHNlLCJjcmVhdGVkQXQiOiIyMDI1LTEwLTE4VDA0OjIzOjE5LjQ3MVoiLCJ1cGRhdGVkQXQiOiIyMDI1LTEwLTE4VDA0OjIzOjE5LjQ3MVoiLCJfX3YiOjB9LCJpYXQiOjE3NjA3NjE0MjYsImV4cCI6MTc2MTM2NjIyNn0.jYgIiRaSv72QE9jvlwEi9NHB55RyDTPAdC4ji9gaMik",
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    toast.error("Invalid request");
  }
};

export const loginUser = async (userData) => {
  try {
    const response = await fetch(`${BASE_URL}/api/v1/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie:
          "token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7Il9pZCI6IjY4ZjMxNjM3NmNhNDI4ZGU4Njg2ZmE2NiIsIm5hbWUiOiJrYXJ0aWsiLCJlbWFpbCI6ImthcnRpa0BnbWFpbC5jb20iLCJwYXNzd29yZCI6IiQyYSQxMCRyUVZuMkUyRTEuOWNuTU5uRlNPcFRPd2tpVkxKdDFmSVc4TE1MT0hMSWxLSFJOMW9mNHk5bSIsInJvbGUiOiJhZG1pbiIsInN0YXR1cyI6dHJ1ZSwidmVyaWZpY2F0aW9uVG9rZW4iOiIyMjk0NzkiLCJ2ZXJpZmljYXRpb25Ub2tlbkV4cGlyZXNBdCI6IjIwMjUtMTAtMTlUMDQ6MjM6MTkuNDY5WiIsImlzVmVyaWZpZWQiOmZhbHNlLCJjcmVhdGVkQXQiOiIyMDI1LTEwLTE4VDA0OjIzOjE5LjQ3MVoiLCJ1cGRhdGVkQXQiOiIyMDI1LTEwLTE4VDA0OjIzOjE5LjQ3MVoiLCJfX3YiOjB9LCJpYXQiOjE3NjA3NjE0MjYsImV4cCI6MTc2MTM2NjIyNn0.jYgIiRaSv72QE9jvlwEi9NHB55RyDTPAdC4ji9gaMik",
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    toast.error("Invalid request");
  }
};

export const forgotUser = async (userData) => {
  try {
    const response = await fetch(`${BASE_URL}/api/v1/auth/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie:
          "token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7Il9pZCI6IjY4ZjMxNjM3NmNhNDI4ZGU4Njg2ZmE2NiIsIm5hbWUiOiJrYXJ0aWsiLCJlbWFpbCI6ImthcnRpa0BnbWFpbC5jb20iLCJwYXNzd29yZCI6IiQyYSQxMCRyUVZuMkUyRTEuOWNuTU5uRlNPcFRPd2tpVkxKdDFmSVc4TE1MT0hMSWxLSFJOMW9mNHk5bSIsInJvbGUiOiJhZG1pbiIsInN0YXR1cyI6dHJ1ZSwidmVyaWZpY2F0aW9uVG9rZW4iOiIyMjk0NzkiLCJ2ZXJpZmljYXRpb25Ub2tlbkV4cGlyZXNBdCI6IjIwMjUtMTAtMTlUMDQ6MjM6MTkuNDY5WiIsImlzVmVyaWZpZWQiOmZhbHNlLCJjcmVhdGVkQXQiOiIyMDI1LTEwLTE4VDA0OjIzOjE5LjQ3MVoiLCJ1cGRhdGVkQXQiOiIyMDI1LTEwLTE4VDA0OjIzOjE5LjQ3MVoiLCJfX3YiOjB9LCJpYXQiOjE3NjA3NjE0MjYsImV4cCI6MTc2MTM2NjIyNn0.jYgIiRaSv72QE9jvlwEi9NHB55RyDTPAdC4ji9gaMik",
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();
    console.log(data, "llll");

    return data;
  } catch (error) {
    toast.error("Invalid request");
  }
};

export const checkAuth = async () => {
  try {
    const response = await fetch(`${BASE_URL}/api/v1/auth/check`, {
      method: "GET",
      headers: {
        Cookie:
          "token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7Il9pZCI6IjY4ZjMxNjM3NmNhNDI4ZGU4Njg2ZmE2NiIsIm5hbWUiOiJrYXJ0aWsiLCJlbWFpbCI6ImthcnRpa0BnbWFpbC5jb20iLCJwYXNzd29yZCI6IiQyYSQxMCRyUVZuMkUyRTEuOWNuTU5uRlNPcFRPd2tpVkxKdDFmSVc4TE1MT0hMSWxLSFJOMW9mNHk5bSIsInJvbGUiOiJhZG1pbiIsInN0YXR1cyI6dHJ1ZSwidmVyaWZpY2F0aW9uVG9rZW4iOiIyMjk0NzkiLCJ2ZXJpZmljYXRpb25Ub2tlbkV4cGlyZXNBdCI6IjIwMjUtMTAtMTlUMDQ6MjM6MTkuNDY5WiIsImlzVmVyaWZpZWQiOmZhbHNlLCJjcmVhdGVkQXQiOiIyMDI1LTEwLTE4VDA0OjIzOjE5LjQ3MVoiLCJ1cGRhdGVkQXQiOiIyMDI1LTEwLTE4VDA0OjIzOjE5LjQ3MVoiLCJfX3YiOjB9LCJpYXQiOjE3NjA3NjE0MjYsImV4cCI6MTc2MTM2NjIyNn0.jYgIiRaSv72QE9jvlwEi9NHB55RyDTPAdC4ji9gaMik",
      },
      redirect: "follow",
      credentials: "include",
      //   body: JSON.stringify(userData),
    });

    const data = await response.json();
    console.log(data, "usersss data");
    return data;
  } catch (error) {
    toast.error("Invalid request");
  }
};

// export const registerPatient = async (userData) => {
//   try {
//     const response = await fetch(`${BASE_URL}/api/v1/patient`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(userData),
//     });

//     const data = await response.json();
//     return data;
//   } catch (error) {
//     toast.error("Invalid request");
//   }
// };

export const registerPatient = async (userData) => {
  try {
    const response = await api.post("/api/v1/patient", userData);
    return response.data; // Axios wraps the response, no need for .json()
  } catch (error) {
    console.error(error);
    throw error; // throw so frontend can catch it
  }
};
