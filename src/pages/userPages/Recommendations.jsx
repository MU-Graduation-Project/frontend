import UserNavbar from "../../components/common/UserNavbar";
import { useGetEventsRecommndationsQuery } from "../../store/userApi";
import EventCard from "../../components/userView/EventCard";
import { useState, useEffect, useRef } from "react";

const Recommendations = () => {
  const [page, setPage] = useState(1);
  const [events, setEvents] = useState([]);
  const observerRef = useRef(null);

  const { data, isLoading, isFetching } = useGetEventsRecommndationsQuery({
    page,
    limit: 9
  });

  const hasMore = page < (data?.meta?.totalPages || 0);

  // Add new events without duplicates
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

  // Infinite Scroll
useEffect(() => {
  const currentElement = observerRef.current;

  if (!currentElement || !hasMore || isFetching || events.length === 0) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        setPage((prev) => prev + 1);
      }
    },
    { threshold: 0.5 }
  );

  observer.observe(currentElement);

  return () => observer.disconnect();
}, [hasMore, isFetching, events.length]);
  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <UserNavbar />

      <div className="container mx-auto px-3 xl:px-12">
        <div className="my-10">
          <h3 className="text-secondary text-3xl font-bold">
            Recommended For You
          </h3>

          <p className="text-lightbrown my-2">
            Discover events picked for your interests and happening near you.
          </p>

          <div className="grid my-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {events.map((rec) => (
              <EventCard key={rec.id} event={rec} />
            ))}
          </div>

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
        </div>
      </div>
    </div>
  );
};

export default Recommendations;
