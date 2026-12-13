import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import { useGetEventsRecommndationsQuery } from "../../store/userApi";

import { Link } from "react-router-dom";

import EventCard from "./EventCard";
const RecommendedForYou = () => {
  const { data: recommendations, isLoading } =
    useGetEventsRecommndationsQuery({
    page: 1,
    limit: 3,
  });

  if (isLoading) return <p>Loading...</p>;
  return (
    <div className="my-10">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-secondary text-3xl font-bold">
            Recommended For You
          </h3>
          <p className="text-lightbrown my-2">
            Discover events picked for your interests and happening near you.
          </p>
        </div>
        <Link
          to="/user/recommendations"
          className="text-secondary font-semibold flex items-center"
        >
          See More
          <MdOutlineKeyboardDoubleArrowRight className="ms-1  text-xl" />
        </Link>
      </div>
      <div className="grid my-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {recommendations?.events?.map((rec) => (
          <EventCard key={rec.id} event={rec} />
        ))}
      </div>
    </div>
  );
};

export default RecommendedForYou;
