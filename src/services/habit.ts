import { API_BASE_URL } from "@/utils/constants";
import axios from "axios";

export const getHabits = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/habits`, { withCredentials: true });
    return response.data;
  } catch (error) {
    console.error(error);
  }
};
