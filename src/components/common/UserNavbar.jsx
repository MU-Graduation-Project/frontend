import { Link,  useNavigate } from "react-router-dom";
import { useLogoutMutation } from "../../store/authApi";
import { logout } from "../../store/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { RxHamburgerMenu } from "react-icons/rx";
import { useState } from "react";
import { BsStars } from "react-icons/bs";
import { LuMessageCircleMore } from "react-icons/lu";
import { IoPersonOutline } from "react-icons/io5";
import { PiTicket } from "react-icons/pi";
import Switch from '../../Images/SwitchToBusiness.png';
import { AiOutlineQuestionCircle } from "react-icons/ai";
import { MdOutlineLogout } from "react-icons/md"; 
import NotificationDropdown from "../userView/NotificationDropdown";
const UserNavbar = () => {
  const [logoutUser, { isLoading }] = useLogoutMutation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openRightMenu, setOpenRightMenu] = useState(false);
  const [openNotifications, setOpenNotifications] = useState(false);
  const { user } = useSelector((state) => state.auth);

  const initials =`${user?.firstName?.slice(0, 1) || ""}${user?.lastName?.slice(0, 1) || ""}`.toUpperCase();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticated } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    if (!isAuthenticated || isLoading) return;

    try {
      await logoutUser().unwrap();
    } catch (error) {
      toast.error(error || "Backend logout failed");
    }
    dispatch(logout());
    navigate("/auth/login");
  };
const notifications = [
  {
    id: 1,
    title: "Ticket Ready!",
    description: "Your ticket is ready. View it anytime from My Bookings.",
    time: "3 min",
    isRead: false
  },
  {
    id: 2,
    title: "Booking Confirmed!",
    description: "Your booking for Cairo AI & Innovation Summit is confirmed.",
    time: "2 h",
    isRead: false
  },
  {
    id: 3,
    title: "New Event Alert!",
    description: "A new event matching your interests is now available.",
    time: "2 d",
    isRead: true
  },
  {
    id: 4,
    title: "New Provider Match",
    description: "We found a provider who matches your event needs and budget.",
    time: "15/11/2026",
    isRead: true
  },
  {
    id: 5,
    title: "Provider Accepted!",
    description: "Your booking request has been accepted by the provider.",
    time: "15/11/2026",
    isRead: true
  }
];
  return (
    <div className="relative flex flex-col lg:flex-row md:justify-between p-3 items-center xl:px-12 ">
      <div className="w-full flex justify-between items-center lg:w-auto">
        <h2 className="font-bold text-4xl text-primary">Logo</h2>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-4xl text-primary lg:hidden"
        >
          <RxHamburgerMenu />
        </button>
      </div>

      <div className="hidden lg:flex text-secondary font-semibold gap-5">
        <span>Explore Events</span>
        <span>My Schedule</span>
        <span>My Events</span>
        <span>Providers</span>
      </div>

      <div className="hidden lg:flex items-center gap-3 relative">
  
        <Link
          to=""
          className="flex gap-1 bg-primary rounded-3xl p-2 text-white items-center"
        >
          <BsStars className="text-white" />
          <span>Organize an event</span>
        </Link>
        <NotificationDropdown
          isOpen={openNotifications}
          notifications={notifications}
          onToggle={() => {
            setOpenNotifications(!openNotifications);
            setOpenRightMenu(false);
          }}
        />
        <LuMessageCircleMore className="text-2xl" />
        <span
          className="bg-[#E5E5E5] text-primary py-2 px-3 rounded-full font-semibold"
          onClick={() => {
            setOpenRightMenu(!openRightMenu);
            setOpenNotifications(false);
          }}
        >
          {initials}
        </span>
        {openRightMenu ? (
          <div className=" absolute flex flex-col border border-1 border-[#E5D7CE] bg-white z-50 top-12 right-0 p-6 rounded-lg  ">
            <h3 className="font-semibold">
              <span className="capitalize me-1">{user.firstName}</span>
              <span>
                {user.lastName?.charAt(0).toUpperCase() +
                  user.lastName?.slice(1)}
              </span>
            </h3>
            <span className="font-light text-sm mt-1 mb-3">{user.email}</span>
            <hr />
            <Link
              to="/user/profile"
              className="flex gap-2 items-center font-medium mt-4 mb-1"
            >
              <IoPersonOutline className="text-xl" />
              <span>Profile</span>
            </Link>
            <p className="flex gap-2 items-center font-medium mt-3 mb-1">
              <PiTicket className="text-xl" />
              <span>My Tickets</span>
            </p>
            <p className="flex gap-2 items-center font-medium mt-3 mb-1">
              <img src={Switch} className="h-6 w-6 text-xl" />
              <span>Switch to Provider Account</span>
            </p>
            <p className="flex gap-2 items-center font-medium mt-3 mb-1">
              <AiOutlineQuestionCircle className="text-xl" />
              <span>Help</span>
            </p>

            <button
              onClick={handleLogout}
              disabled={isLoading}
              className="flex gap-2 items-center font-medium mt-3 mb-1"
            >
              <MdOutlineLogout className="text-xl" />
              <span>{isLoading ? "Logging out..." : "Logout"}</span>
            </button>
            <hr />
            <p className="mb-2 mt-5">Privacy Policy</p>
            <p>Terms of Use</p>
          </div>
        ) : (
          ""
        )}
      </div>

      <div
        className={`lg:hidden w-full flex flex-col items-center gap-5  transition-all duration-300 ease-in-out ${
          isMenuOpen ? "max-h-96 opacity-100 py-5" : "max-h-0 opacity-0 py-0"
        }`}
      >
        <div className="flex flex-col items-center gap-4 text-secondary font-semibold">
          <span>Explore Events</span>
          <span>How it works</span>
          <span>For Business</span>
        </div>

        <div className="flex  items-center gap-3">
          <Link
            to=""
            className="flex w-[200px]  gap-1 bg-primary rounded-3xl p-2 text-white items-center"
          >
            <BsStars className="text-white" />
            <span>Organize an event</span>
          </Link>
          <NotificationDropdown
            isOpen={openNotifications}
            notifications={notifications}
            onToggle={() => {
              setOpenNotifications(!openNotifications);
              setOpenRightMenu(false);
            }}
          />
          <LuMessageCircleMore className="text-2xl" />
          <span
            className="bg-[#E5E5E5] text-primary py-2 px-3 rounded-full font-semibold"
            onClick={() => {
              setOpenRightMenu(!openRightMenu);
              setOpenNotifications(false);
            }}
          >
            {initials}
          </span>
          {openRightMenu && (
            <div className="absolute flex flex-col border border-[#E5D7CE] bg-white  top-65 right-15 p-6 rounded-lg w-64 z-200">
              <h3 className="font-semibold">
                <span className="capitalize me-1">{user.firstName}</span>
                <span>
                  {user.lastName?.charAt(0).toUpperCase() +
                    user.lastName?.slice(1)}
                </span>
              </h3>
              <span className="font-light text-sm mt-1 mb-3">{user.email}</span>
              <hr />
              <Link
                to="/user/profile"
                className="flex gap-2 items-center font-medium mt-4 mb-1"
              >
                <IoPersonOutline className="text-xl" />
                <span>Profile</span>
              </Link>
              <p className="flex gap-2 items-center font-medium mt-3 mb-1">
                <PiTicket className="text-xl" />
                <span>My Tickets</span>
              </p>
              <p className="flex gap-2 items-center font-medium mt-3 mb-1">
                <img src={Switch} className="h-6 w-6 text-xl" />
                <span>Switch to Provider Account</span>
              </p>
              <p className="flex gap-2 items-center font-medium mt-3 mb-1">
                <AiOutlineQuestionCircle className="text-xl" />
                <span>Help</span>
              </p>

              <button
                onClick={handleLogout}
                disabled={isLoading}
                className="flex gap-2 items-center font-medium mt-3 mb-1"
              >
                <MdOutlineLogout className="text-xl" />
                <span>{isLoading ? "Logging out..." : "Logout"}</span>
              </button>
              <hr />
              <p className="mb-2 mt-5">Privacy Policy</p>
              <p>Terms of Use</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserNavbar;
