import Header from "@/components/layout/Header";
import { Outlet } from "react-router";

const Home = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default Home;
