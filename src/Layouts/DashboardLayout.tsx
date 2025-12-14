import { Outlet } from "react-router";

const DashboardLayout = () => {
  return (
    <div>
      Dashboard Layout
      <div>
        <Outlet />
      </div>
    </div>
  );
};
export default DashboardLayout;
