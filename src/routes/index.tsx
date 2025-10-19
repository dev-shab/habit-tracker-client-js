import { createBrowserRouter } from "react-router";
import Dashboard from "@/pages/Dashboard";
import SignUp from "@/pages/SignUp";
import Login from "@/pages/Login";
import Home from "@/components/layout/Home";
import Calendar from "@/pages/Calendar";

const router = createBrowserRouter([
  {
    element: <Home />,
    children: [
      { path: "/", element: <Dashboard /> },
      { path: "/calendar/:id", element: <Calendar /> },
    ],
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: "/login",
    element: <Login />,
  },
]);

export default router;
