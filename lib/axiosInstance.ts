// lib/axiosInstance.js

import axios from "axios";
import { useSession } from "next-auth/react";

const axiosInstance = axios.create({
  baseURL: "http://localhost:8004", // Replace with your API base URL
  headers: {
    "Content-Type": "application/json",
    Authorization: "",
  },
});

const useAxiosInterceptor = () => {
  const { data: session } = <any>useSession();
  // console.log("inside interceptor session",session)
  axiosInstance.interceptors.request.use(
    config => {
      if (session && session.accessToken) {
        // console.log("inside interceptor session.accessToken",session.accessToken)
        config.headers.Authorization = `Bearer ${session.accessToken}`;
      }
      return config;
    },
    error => {
      return Promise.reject(error);
    }
  );
};

const useAxiosInterceptorWithSession = (session: any) => {
  // console.log("inside interceptor session",session)
  axiosInstance.interceptors.request.use(
    config => {
      if (session && session.accessToken) {
        // console.log("inside interceptor session.accessToken",session.accessToken)
        config.headers.Authorization = `Bearer ${session.accessToken}`;
      }
      return config;
    },
    error => {
      return Promise.reject(error);
    }
  );
};

// useAxiosInterceptor();
export { axiosInstance, useAxiosInterceptor, useAxiosInterceptorWithSession };
/////////////////////