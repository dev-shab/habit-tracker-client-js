import { API_BASE_URL } from "@/utils/constants";
import axios from "axios";

export const getCompletions = async (habitId: string, startDate: string, endDate: string) => {
  try {
    const { data: response } = await axios.get(
      `${API_BASE_URL}/completions/habit/${habitId}?startDate=${startDate}&endDate=${endDate}`,
      {
        withCredentials: true,
      }
    );
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const createCompletion = async (habitId: string, date: string) => {
  try {
    const { data: response } = await axios.post(
      `${API_BASE_URL}/completions/`,
      { habitId, date },
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const deleteCompletion = async (habitId: string, date: string) => {
  try {
    const { data: response } = await axios.delete(
      `${API_BASE_URL}/completions/${habitId}/${date}`,
      {
        withCredentials: true,
      }
    );
    return response.data;
  } catch (error) {
    console.error(error);
  }
};
