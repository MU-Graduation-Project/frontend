import UserNavbar from "../../components/common/UserNavbar";
import { useGetEventsRecommndationsQuery } from "../../store/userApi";
import { CiHeart } from "react-icons/ci";
import ConcertTrial from "../../Images/ConcertTrial.png";
import { CiCalendarDate } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import { CiClock2 } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
const Recommendations = () => {
  const { data: recommendations ,isLoading} =
    useGetEventsRecommndationsQuery();
    const navigate = useNavigate();
    if (isLoading) return <p>Loading...</p>;
  
  return (
    <div>
      <UserNavbar />
      <div className="container mx-auto px-3 xl:px-12">
        <div className="my-10">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-secondary text-3xl font-bold">
                Recommended For You
              </h3>
              <p className="text-lightbrown my-2">
                Discover events picked for your interests and happening near
                you.
              </p>
            </div>
          </div>
          <div className="grid my-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {recommendations?.events?.map((rec) => (
              <div
                className="  relative border-1 border-[#FCF4EF] p-4 rounded-xl"
                key={rec.id}
                onClick={() => navigate(`/user/event-details/${rec.id}`)}
              >
                <div className="w-full h-[350px] relative">
                  <img
                    src={ConcertTrial}
                    className="w-full h-full object-cover rounded-lg"
                  />
                  <CiHeart className="absolute top-4 right-4 z-10 bg-black/60 p-2 rounded-full text-white text-4xl cursor-pointer" />
                </div>
                <h3 className="font-bold my-2 text-xl h-[50px]">{rec.title}</h3>
                <p className="text-primary font-semibold my-3">
                  EGP 350-15,000
                </p>
                <div className="text-[#7D6B60] ">
                  <div className="w-full flex gap-1 flex-wrap my-2 text-sm">
                    <p className="flex gap-1 items-center w-48">
                      <CiCalendarDate />
                      <span> Friday, Dec 18, 2026</span>
                    </p>
                    <p className="flex gap-1 items-center w-48">
                      <CiClock2 />
                      <span>10:00 AM – 5:00 PM</span>
                    </p>
                  </div>
                  <p className="flex gap-1 items-center w-full my-2 text-sm">
                    <IoLocationOutline />
                    <span>The GrEEK Campus, Downtown Cairo, Egypt</span>
                  </p>
                  <p className="my-3 text-md">
                    Explore AI innovations, emerging technologies, and trends
                    shaping tomorrow's world.
                  </p>
                </div>
                <button
                  onClick={() => navigate(`/user/event-details/${rec.id}`)}
                  className="text-background bg-primary p-2 w-full rounded-3xl bottom-5 "
                >
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Recommendations
