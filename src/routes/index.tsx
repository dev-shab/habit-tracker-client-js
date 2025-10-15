import { createBrowserRouter } from "react-router";
import Dashboard from "@/pages/Dashboard";
import SignUp from "@/pages/Signup";
import Login from "@/pages/Login";
import Home from "@/components/layout/Home";

const router = createBrowserRouter([
  {
    element: <Home />,
    children: [{ path: "/", element: <Dashboard /> }],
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
