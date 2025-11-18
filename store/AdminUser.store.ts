import { User } from "@/types/MyType.type";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { string, z, ZodString } from "zod";

interface AdminStore {
  tabs: ["Home", "user", "products", "orders"];
  user: Array<User>;
}
const AdminUser = z.object({
  id: z.number(),
  first_name: z.string(),
  last_name: z.string(),
});

export const useAdminStore = create<AdminStore>()(
  persist(
    (Set) => ({
      tabs: ["Home", "user", "products", "orders"],
      user: [],
    }),
    { name: "admin-store" }
  )
);
