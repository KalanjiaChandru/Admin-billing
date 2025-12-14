import { Link, Outlet } from "react-router";
import SideBar from "../../components/common/sideBar";

const Dashboard = () => {
  return (
    <div>
      welcome to dashboard
      <div>
        <SideBar />
      </div>
      <Link to="/products">click me </Link>
      <Outlet />
    </div>
  );
};

export default Dashboard;
