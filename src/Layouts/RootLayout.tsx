import { Outlet } from "react-router";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";

const RootLayout = () => {
  return (
    <div className=" min-h-screen flex flex-col grow">
      <Header />
      <div className="flex flex-col grow">
        <Outlet />
      </div>
      <div className="">
        <Footer />
      </div>
    </div>
  );
};
export default RootLayout;
