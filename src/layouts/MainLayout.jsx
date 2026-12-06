
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="container px-6">
    {/* // <div className="w-full min-h-screen"> */}
      <Outlet />
    </div>
  );
}

export default MainLayout;

