import envConfig from "@/config/envConfig";
import { IMeta } from "@/types";
import { AxiosError, AxiosRequestConfig } from "axios";
import { instance as axiosInstance } from "./axiosInstance";
const baseUrl = envConfig.serverApi;

export const axiosQuery = async ({
  url,
  method = "GET",
  data,
  params,
  contentType,
}: {
  url: string;
  method?: AxiosRequestConfig["method"];
  data?: AxiosRequestConfig["data"];
  params?: AxiosRequestConfig["params"];
  contentType?: string;
  meta?: IMeta;
}) => {
  try {
    const result = await axiosInstance({
      url: baseUrl + url,
      method,
      data,
      params,
      headers: {
        "Content-Type": contentType || "application/json",
      },
    });

    return {
      success: true,
      status: result.status,
      data: result.data,
    };
  } catch (axiosError) {
    const err = axiosError as AxiosError;

    return {
      success: false,
      error: {
        status: err.response?.status || 500,
        data: err.response?.data || err.message || "Something went wrong!",
      },
    };
  }
};
