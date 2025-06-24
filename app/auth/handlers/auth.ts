"use server";
import { HttpStatusCode } from "axios";
import { API } from "../../../store/API";
import { User } from "@/types/MyType.type";

export async function login(guest: {
  email: string;
  password: string;
}): Promise<User | null> {
  try {
    const res = await API.post("/auth/login", guest);
    return {
      ...res.data,
    };
  } catch (error) {
    return null;
  }
  return null;
}
