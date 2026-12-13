import { memo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CiCalendarDate, CiHeart, CiClock2 } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import {
  useAddEventToFavouritesMutation,
  useDeleteEventFromFavouritesMutation
} from "../../store/userApi";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
const EventCard = ({ event }) => {
  const [isSaved, setIsSaved] = useState(event.isSaved);
const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    setIsSaved(event.isSaved);
  }, [event.isSaved]);
  const navigate = useNavigate();

  const [addToFavorites, { isLoading: adding }] =
    useAddEventToFavouritesMutation();

  const [deleteFromFavorites, { isLoading: deleting }] =
    useDeleteEventFromFavouritesMutation();

  const isLoading = adding || deleting;
const handleFavorite = async (e) => {
  e.stopPropagation();

  if (isLoading) return;

  const previousState = isSaved;

  setIsSaved(!previousState);

  try {
    if (previousState) {
      await deleteFromFavorites(event.id).unwrap();
      toast.success("Removed from favorites");
    } else {
      await addToFavorites(event.id).unwrap();
      toast.success("Added to favorites");
    }
  } catch (error) {
    // Rollback if API fails
    setIsSaved(previousState);
    toast.error("Something went wrong");
  }
};

  return (
    <div
      className="relative border bg-[#FFFFFF] border-[#FCF4EF] p-4 rounded-xl cursor-pointer"
      onClick={() => navigate(`/user/event-details/${event.id}`)}
    >
      <div className="relative">
        <img
          src={event.imageUrl}
          alt={event.title}
          className="rounded-xl w-full h-64 object-cover"
        />

    {user&&   <button
          type="button"
          onClick={handleFavorite}
          disabled={isLoading}
          className={`absolute top-4 right-4 z-10 p-2 rounded-full text-4xl cursor-pointer bg-black/60
        ${isLoading ? "opacity-50" : ""}
      `}
        >
          {isSaved ? (
            <FaHeart className="text-primary h-4 w-5" />
          ) : (
            <CiHeart className="text-white h-4 w-5" />
          )}
        </button>}
      </div>

      <h3 className="font-bold my-2 text-xl h-[50px]">{event.title}</h3>

      <p className="text-primary font-semibold my-3">
        EGP {event.minPrice}-{event.maxPrice}
      </p>

      <div className="text-[#7D6B60]">
        <div className="w-full flex gap-1 flex-wrap my-2 text-sm">
          <p className="flex gap-1 items-center w-48">
            <CiCalendarDate />
            <span>
              {new Date(event.startDateTime).toLocaleDateString("en-US", {
                day: "numeric",
                month: "long",
                year: "numeric"
              })}
            </span>
          </p>

          <p className="flex gap-1 items-center w-48">
            <CiClock2 />
            <span>
              {new Date(event.startDateTime).toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true
              })}
              –
              {new Date(event.endDateTime).toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true
              })}
            </span>
          </p>
        </div>

        <p className="flex gap-1 items-center w-full my-2 text-sm h-[30px]">
          <IoLocationOutline />
          <span>{event.location}</span>
        </p>

        <p className="my-3 text-md h-[120px]">{event.description}</p>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          navigate(`/user/event-details/${event.id}`);
        }}
        className="text-background bg-primary p-2 w-full rounded-3xl"
      >
        Book Now
      </button>
    </div>
  );
};

export default memo(EventCard);
