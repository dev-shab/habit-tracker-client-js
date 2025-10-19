import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router";
import Header from "@/components/layout/Header";
import * as authService from "@/services/auth";
import { useUser } from "@/hooks/useUser";

const Home = () => {
  const { setUser } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCurrentUser = async () => {
      const response = await authService.currentUser();
      if (response?.data?.user) {
        setUser(response.data.user);
      } else {
        navigate("/login");
      }
    };
    fetchCurrentUser();
  }, []);
  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </>
  );
};

export default Home;
