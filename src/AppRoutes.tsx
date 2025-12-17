import { createBrowserRouter } from "react-router";
import Dashboard from "./pages/users/Dashboard";
import Products from "./pages/users/Products";
import RootLayout from "./Layouts/RootLayout";
import DashboardLayout from "./Layouts/DashboardLayout";
import LandingPage from "./pages/unAuthorized/LandingPage";
import About from "./components/common/About";
import Register from "./pages/unAuthorized/Register";
import AuthLayout from "./Layouts/AuthLayout";
import Login from "./pages/unAuthorized/Login";

const AppRoutes = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: "products",
            element: <Products />,
          },
        ],
      },
    ],
  },
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },
]);

export default AppRoutes;
