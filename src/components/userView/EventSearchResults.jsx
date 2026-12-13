import { useGetEventsQuery } from "../../store/userApi";
import EventCard from "./EventCard";
import { useState, useEffect, useRef } from "react";

const EventSearchResults = ({ filters }) => {
  const [events, setEvents] = useState([]);
  const [page, setPage] = useState(1);
  const observerRef = useRef(null);

  const apiFilters = {
    ...filters,
    page,
    eventTypeIds: filters.eventTypeIds.filter(Boolean)
  };

  if (!apiFilters.from) delete apiFilters.from;
  if (!apiFilters.to) delete apiFilters.to;

  const { data, isLoading, isFetching, error } = useGetEventsQuery(apiFilters);

  const meta = data?.meta;
  const hasMore = page < (meta?.totalPages || 0);

  // Reset when search filters change
  const filtersKey = JSON.stringify({
    ...filters,
    onPageChange: undefined,
    page: undefined
  });

  const previousFilters = useRef(filtersKey);

  useEffect(() => {
    if (previousFilters.current !== filtersKey) {
      previousFilters.current = filtersKey;
      setPage(1);
      setEvents([]);
    }
  }, [filtersKey]);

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

  // Infinite Scroll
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
      <div className="py-20 text-center text-secondary">Loading events...</div>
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
    <section className="py-10">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-secondary">Search Results</h2>

          <p className="text-lightbrown mt-2">
            {meta?.totalItems || 0} events found
          </p>
        </div>

        {isFetching && (
          <span className="text-sm text-primary">Updating...</span>
        )}
      </div>

      {events.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <h3 className="text-xl font-bold text-secondary">No Events Found</h3>

          <p className="text-lightbrown mt-2">
            Try changing your search or filters.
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
  );
};

export default EventSearchResults;
