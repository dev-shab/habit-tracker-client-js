import { createBrowserRouter } from "react-router";
import Dashboard from "@/pages/Dashboard";
import SignUp from "@/pages/Signup";
import Login from "@/pages/Login";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard />,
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
