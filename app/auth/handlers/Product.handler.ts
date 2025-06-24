import { Filter } from "@/types/Filter.type";
import { API } from "../../../store/API";



export const produtList = async (filter: Filter) => {

  return await API.get("/products", {
    params: JSON.stringify(filter),
  });
};
