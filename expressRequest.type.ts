import { NextRequest } from "next/server";
import { User } from "./types/MyType.type";

export interface ExpressRequest extends NextRequest {
  user: User | null;
}
