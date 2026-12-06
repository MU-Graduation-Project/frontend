import { IoMdNotificationsOutline } from "react-icons/io";

const NotificationDropdown = ({ isOpen, onToggle, notifications }) => {
  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className="text-3xl text-secondary hover:text-primary transition-colors mt-2"
      >
        <IoMdNotificationsOutline />
      </button>

      {isOpen && (
        <div className="absolute top-18 -right-25 lg:w-[440px] w-[355px]  bg-white border border-[#E5D7CE] rounded-2xl shadow-lg z-50 overflow-hidden">
          <h2 className="text-2xl font-bold text-[#292524] px-6 py-6 border-b border-[#F3EAE5]">
            Notifications
          </h2>

          <div className="max-h-[400px] overflow-y-auto">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`flex justify-between gap-3 px-6 py-4 transition-colors ${
                  !notification.isRead ? "bg-[#FFFAF6]" : "bg-white"
                }`}
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[17px] text-[#292524] mb-1">
                    {notification.title}
                  </h3>

                  <p className="text-sm text-[#77716D] leading-5">
                    {notification.description}
                  </p>
                </div>

                <div className="flex flex-col items-end justify-between shrink-0">
                  <span
                    className={`text-sm ${
                      !notification.isRead ? "text-[#D97736]" : "text-[#999999]"
                    }`}
                  >
                    {notification.time}
                  </span>

                  {!notification.isRead && (
                    <span className="w-3 h-3 rounded-full bg-primary mt-3" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default NotificationDropdown;
