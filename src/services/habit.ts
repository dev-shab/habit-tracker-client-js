import { API_BASE_URL } from "@/utils/constants";
import axios from "axios";

export const getHabit = async (id: string) => {
  try {
    const { data: response } = await axios.get(`${API_BASE_URL}/habits/${id}`, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const getHabits = async () => {
  try {
    const { data: response } = await axios.get(`${API_BASE_URL}/habits`, { withCredentials: true });
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const createHabit = async ({ name, color }: { name: string; color: string }) => {
  try {
    const { data: response } = await axios.post(
      `${API_BASE_URL}/habits`,
      { name, color },
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const editHabit = async ({
  id,
  name,
  color,
}: {
  id: string;
  name: string;
  color: string;
}) => {
  try {
    const { data: response } = await axios.put(
      `${API_BASE_URL}/habits/${id}`,
      { name, color },
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const deleteHabit = async ({ id }: { id: string }) => {
  try {
    const { data: response } = await axios.delete(`${API_BASE_URL}/habits/${id}`, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error(error);
  }
};
