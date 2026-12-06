import UserNavbar from "../../components/common/UserNavbar";
import { Link, useParams } from "react-router-dom";
import { useGetEventDetailsQuery } from "../../store/userApi";
import ConcertTrial from "../../Images/ConcertTrial.png";
import { CiHeart } from "react-icons/ci";
import { CiCalendarDate } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import { CiClock2 } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import { useGetEventsRecommndationsQuery } from "../../store/userApi";
import { useMemo } from "react";
const EventDetails = () => {
  const { id } = useParams();
  console.log(id);
  const { data, isLoading, error } = useGetEventDetailsQuery(id);
  const { data: recommendations } =
    useGetEventsRecommndationsQuery();
  const navigate = useNavigate();
const randomEvents = useMemo(() => {
  return [...(recommendations?.events || [])]
    .filter((event) => event.id !== id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
}, [recommendations, id]);
  const initials =
    `${data?.owner?.firstName?.slice(0, 1) || ""}${data?.owner?.lastName?.slice(0, 1) || ""}`.toUpperCase();

  if (isLoading) return <p>Loading...</p>;

  if (error) return <p>Something went wrong!</p>;

  if (!data) return <p>Event not found</p>;

  return (
    <div>
      <UserNavbar />
      <div className="bg-[#fdfcfb] min-h-screen w-full ">
        <div className="container mx-auto px-3 xl:px-12 py-5 ">
          <p className="text-[#5B4B41] font-semibold">
            Explore/{data.type.name}/{data.title}
          </p>
          <div className="w-full my-3 h-[450px] relative ">
            <img
              src={ConcertTrial}
              className="w-full h-full object-cover rounded-lg"
            />
            <CiHeart className="absolute top-4 right-4 z-10 bg-black/60 p-2 rounded-full text-white text-4xl cursor-pointer" />
            {/* {data.interests.map((interest) => ( */}
            <div className="bg-white rounded-3xl p-3 text-secondary absolute bottom-5 left-5 font-semibold">
              {data.type?.name}
            </div>
            {/* ))} */}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8">
              <h1 className="text-4xl font-bold my-3 text-secondary">
                {data.title}
              </h1>
              <div className="bg-white rounded-xl p-5 shadow-md mt-5 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-1">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#FFA46D4D] flex items-center justify-center shrink-0">
                      <CiCalendarDate className="text-primary text-2xl" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Date</p>
                      <p className="text-sm md:text-base font-semibold text-gray-900">
                        <p>{new Date(data.endDateTime).toLocaleDateString()}</p>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#FFA46D4D] flex items-center justify-center shrink-0">
                      <CiClock2 className="text-primary text-2xl" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Time</p>
                      <p className="text-sm md:text-base font-semibold text-gray-900">
                        10:00 AM – 5:00 PM
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 md:col-span-2">
                    <div className="w-12 h-12 rounded-xl bg-[#FFA46D4D] flex items-center justify-center shrink-0">
                      <IoLocationOutline className="text-primary text-2xl" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">
                        Location
                      </p>
                      <p className="text-sm md:text-base font-semibold text-gray-900">
                        {data.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full flex items-center justify-between my-10">
                <div className="flex gap-2 items-center">
                  <span className="font-bold bg-[#FFA46D4D] rounded-full p-3 text-primary">
                    {initials}
                  </span>
                  <div>
                    <p className="text-gray-500 text-sm">Organized By</p>
                    <p className="text-secondary font-bold">
                      {data.owner?.firstName} {data.owner?.lastName}
                    </p>
                  </div>
                </div>
                <Link className="text-primary font-semibold">View Profile</Link>
              </div>
              <h2 className="font-bold text-2xl my-2 text-secondary">
                About this event
              </h2>
              <p className="text-lightbrown">{data.description}</p>

              <h3 className="text-secondary font-bold text-2xl my-10">
                Schedule
              </h3>
              <table></table>
              <div className="location">
                <h3 className="text-secondary font-bold text-2xl my-10">
                  Location
                </h3>
                <p className="flex justify-between">
                  <span className="text-secondary">{data.location}</span>
                  <span className="text-primary font-semibold">
                    Get Direction
                  </span>
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-md mt-5 lg:col-span-4">
              <h3 className="text-2xl font-semibold text-secondary">
                Select tickets
              </h3>
              <p className="text-lightbrown my-2">
                Start Date: {new Date(data.startDateTime).toLocaleString()}
              </p>
              <div className="border-lightbrown border border-1 p-4 rounded-2xl flex justify-between gap-4 my-5">
                <div>
                  <h2 className="text-secondary font-semibold">Standard</h2>
                  <p>General addmissions,all Sessions</p>
                </div>
                <span className="font-bold text-md text-lightbrown">
                  EGP 350
                </span>
              </div>
              <div className="border-lightbrown border border-1 p-4 rounded-2xl flex justify-between gap-4 my-5">
                <div>
                  <h2 className="text-secondary font-semibold">Premium</h2>
                  <p>General addmissions,all Sessions</p>
                </div>
                <span className="font-bold text-md text-lightbrown">
                  EGP 700
                </span>
              </div>
              <div className="border-lightbrown border border-1 p-4 rounded-2xl flex justify-between gap-4 my-5">
                <div>
                  <h2 className="text-secondary font-semibold">VIP</h2>
                  <p>General addmissions,all Sessions</p>
                </div>
                <span className="font-bold text-md text-lightbrown">
                  EGP 1200
                </span>
              </div>
              <button className="bg-primary text-white font-semibold text-md p-2 text-lg rounded-3xl w-full">
                Continue to Checkout
              </button>
            </div>
          </div>
          <div className="my-10">
            <h3 className="text-secondary font-bold text-2xl my-5">
              More Events you may like
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-4">
              {randomEvents?.map((event) => (
                <div
                  key={event.id}
                  className="border border-bordergrey rounded-lg"
                  onClick={() => navigate(`/user/event-details/${event.id}`)}
                >
                  <img src={event.imageUrl} alt="eventphoto" className="h-[200px] w-full"/>
                  <div className="p-4">
                    <h3 className="text-secondary font-bold text-xl my-5">
                      {event.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-5 text-gray-500  py-5 border-t border-gray-300 mt-15">
            <span>Help</span>
            <span>Contact Support</span>
            <span>Terms</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
