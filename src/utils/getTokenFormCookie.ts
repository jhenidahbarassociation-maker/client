"use client";
import Cookies from "js-cookie";

export const getTokenFormCookie = (tokenName: string) => {
  return Cookies.get(tokenName);
};
