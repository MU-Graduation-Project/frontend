import { useParams, useLocation } from "react-router-dom";
import { useGetEventsQuery } from "../../store/userApi";
import EventCard from "../../components/userView/EventCard";
import { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import Navbar from "../../components/common/Navbar";
import UserNavbar from "../../components/common/UserNavbar";
const EventsByCategory = () => {
const { categoryId } = useParams();
const { user } = useSelector((state) => state.auth);
const location = useLocation();

  const categoryName = location.state?.categoryName || "Category Events";

  const [events, setEvents] = useState([]);
  const [page, setPage] = useState(1);

  const observerRef = useRef(null);

const {
  currentData: data,
  isLoading,
  isFetching,
  error
} = useGetEventsQuery({
  eventTypeId: categoryId,
  page,
  limit: 9
});
  const meta = data?.meta;
  const hasMore = page < (meta?.totalPages || 0);

useEffect(() => {
  setPage(1);
  setEvents([]);
}, [categoryId]);

  // Append events without duplicates
  useEffect(() => {
    if (data?.events) {
      setEvents((prev) => {
        if (page === 1) return data.events;

        const newEvents = data.events.filter(
          (event) => !prev.some((item) => item.id === event.id)
        );

        return [...prev, ...newEvents];
      });
    }
  }, [data, page]);


useEffect(() => {
  const currentElement = observerRef.current;

  if (!currentElement || !hasMore || isFetching) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        setPage((prev) => {
          if (prev < (meta?.totalPages || 0)) {
            return prev + 1;
          }
          return prev;
        });
      }
    },
    { threshold: 0.5 }
  );

  observer.observe(currentElement);

  return () => observer.disconnect();
}, [hasMore, isFetching, meta?.totalPages]);
  if (isLoading) {
    return (
      <div className="py-20 text-center text-secondary">
        Loading events...
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 text-center text-red-500">
        Something went wrong while loading events.
      </div>
    );
  }

    return (
      <>
        {user ? <UserNavbar /> : <Navbar />}
        <section className="py-10 container mx-auto px-3  xl:px-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-secondary">
              {categoryName} Events
            </h2>

            <p className="text-lightbrown mt-2">
              {meta?.totalItems || 0} events found
            </p>
          </div>

          {events.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <h3 className="text-xl font-bold text-secondary">
                No Events Found
              </h3>

              <p className="text-lightbrown mt-2">
                No events available in this category.
              </p>
            </div>
          )}

          {hasMore && (
            <div ref={observerRef} className="text-center py-8 text-secondary">
              {isFetching && "Loading more events..."}
            </div>
          )}

          {!hasMore && events.length > 0 && (
            <p className="text-center py-8 text-gray-400">
              You've seen all events!
            </p>
          )}
        </section>
      </>
    );

};

export default EventsByCategory;

