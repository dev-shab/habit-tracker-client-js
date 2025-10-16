import Header from "@/components/layout/Header";
import { Outlet } from "react-router";

const Home = () => {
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
