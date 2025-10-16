import { API_BASE_URL } from "@/utils/constants";
import axios from "axios";

export const currentUser = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/auth/me`, { withCredentials: true });
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const signUp = async (name: string, email: string, password: string) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/auth/signup`,
      { name, email, password },
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const login = async (email: string, password: string) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/auth/login`,
      { email, password },
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const logout = async () => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/logout`, {}, { withCredentials: true });
    return response.data;
  } catch (error) {
    console.error(error);
  }
};
