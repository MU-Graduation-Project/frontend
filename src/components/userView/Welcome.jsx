
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { IoIosSearch } from "react-icons/io";
import { BsSliders2 } from "react-icons/bs";
import { IoChevronDown } from "react-icons/io5";
import { useGetEventTypesQuery } from "../../store/userApi";

const initialFilters = {
  q: "",
  page: 1,
  limit: 10,
  city: "",
  nearMe: false,
  eventTypeIds: [],
  from: "",
  to: "",
  maxPrice: 5000,
  free: false,
  hideSoldOut: true
};

const hasActiveFilters = (filters) => {
  return (
    filters.city !== initialFilters.city ||
    filters.nearMe ||
    filters.eventTypeIds.length > 0 ||
    filters.from !== "" ||
    filters.to !== "" ||
    filters.maxPrice !== 5000 ||
    filters.free ||
    !filters.hideSoldOut
  );
};

const Welcome = ({ onSearch }) => {
  const governorates = [
    "Cairo",
    "Alexandria",
    "Giza",
    "Qalyubia",
    "Dakahlia",
    "Sharqia",
    "Gharbia",
    "Monufia",
    "Kafr El Sheikh",
    "Beheira",
    "Damietta",
    "Port Said",
    "Ismailia",
    "Suez",
    "North Sinai",
    "South Sinai",
    "Fayoum",
    "Beni Suef",
    "Minya",
    "Assiut",
    "Sohag",
    "Qena",
    "Luxor",
    "Aswan",
    "Red Sea",
    "New Valley",
    "Matrouh"
  ];

const { user } = useSelector((state) => state.auth);
  const { data: eventTypes = [], isLoading: isTypesLoading } =
    useGetEventTypesQuery();
const [openFilter, setOpenFilter] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [filters, setFilters] = useState(initialFilters);
const [selectedDate, setSelectedDate] = useState("any");

  const appliedFiltersRef = useRef(initialFilters);



useEffect(() => {
  const timer = setTimeout(() => {
    const currentFilters = appliedFiltersRef.current;

    const searchFilters = {
      ...currentFilters,
      q: searchValue.trim(),
      page: 1
    };

    if (!searchValue.trim() && !hasActiveFilters(currentFilters)) {
      onSearch(null);
      return;
    }

    onSearch(searchFilters);
  }, 600);

  return () => clearTimeout(timer);
}, [searchValue, onSearch]);
  const handleDateChange = (value) => {
    setSelectedDate(value);
    const now = new Date();

    let from = "";
    let to = "";

    if (value === "today") {
      const start = new Date(now);
      start.setHours(0, 0, 0, 0);

      const end = new Date(start);
      end.setDate(end.getDate() + 1);

      from = start.toISOString();
      to = end.toISOString();
    }

    if (value === "week") {
      from = now.toISOString();

      const end = new Date(now);
      end.setDate(end.getDate() + 7);

      to = end.toISOString();
    }

    if (value === "month") {
      from = now.toISOString();

      const end = new Date(now);
      end.setMonth(end.getMonth() + 1);

      to = end.toISOString();
    }

    setFilters((prev) => ({
      ...prev,
      from,
      to
    }));
  };

  const handleCategoryChange = (id) => {
    setFilters((prev) => ({
      ...prev,
      eventTypeIds: prev.eventTypeIds.includes(id)
        ? prev.eventTypeIds.filter((item) => item !== id)
        : [...prev.eventTypeIds, id]
    }));
  };

  const handleApply = () => {
    const nextFilters = {
      ...filters,
      q: searchValue.trim(),
      page: 1,
      limit: 10
    };

    appliedFiltersRef.current = nextFilters;

    onSearch(
      !searchValue.trim() && !hasActiveFilters(nextFilters) ? null : nextFilters
    );

    setOpenFilter(false);
  };

  const handleReset = () => {
    setSelectedDate("any");
    setFilters(initialFilters);
    appliedFiltersRef.current = initialFilters;
    onSearch(
      searchValue.trim() ? { ...initialFilters, q: searchValue.trim() } : null
    );
  };

  return (
    <div className="bg-linear-to-r from-[#f9be97] to-[#FFE2D0] p-8 mt-20 text-center rounded-3xl flex flex-col items-center">
      <div className="lg:w-[50%] w-[90%]">
        <h2 className="text-4xl text-secondary font-bold">
          Good Morning,
          <span className="capitalize"> {user?.firstName}</span>
        </h2>

        <p className="text-lightbrown my-3 text-center">
          Discover what's new and exciting, and find endless opportunities to
          make every moment memorable.
        </p>

        <div className="block relative text-secondary">
          {/* Search */}
          <input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full border-none focus:outline-none py-3 px-9 rounded-3xl bg-white"
            placeholder="Search"
          />

          <IoIosSearch className="absolute top-3 left-2 text-2xl text-lightbrown" />

          <BsSliders2
            className="absolute top-3 right-4 text-2xl text-lightbrown cursor-pointer"
            onClick={() => setOpenFilter((prev) => !prev)}
          />

          {openFilter && (
            <div className="absolute top-15 right-0 z-50 w-full max-w-[380px] text-start bg-white rounded-xl p-5 shadow-sm border border-[#E5D7CE] text-secondary">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-lg font-semibold">Filters</h2>

                <button
                  type="button"
                  onClick={handleReset}
                  className="text-sm text-primary"
                >
                  Reset
                </button>
              </div>

              <hr className="border-[#D6D3D1]" />

              {/* Date */}
              <section className="py-4 border-b border-[#D6D3D1]">
                <h3 className="font-semibold mb-3">Date</h3>

                <div className="grid grid-cols-2 gap-y-4">
                  {[
                    { label: "Any date", value: "any" },
                    { label: "Today", value: "today" },
                    { label: "This week", value: "week" },
                    { label: "This month", value: "month" }
                  ].map((date) => (
                    <label
                      key={date.value}
                      className="flex items-center gap-2 text-sm cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="date"
                        checked={selectedDate === date.value}
                        onChange={() => handleDateChange(date.value)}
                        className="w-4 h-4 accent-primary"
                      />
                      {date.label}
                    </label>
                  ))}
                </div>
              </section>

              {/* Categories */}
              <section className="py-4 border-b border-[#D6D3D1]">
                <h3 className="font-semibold mb-3">Categories</h3>

                {isTypesLoading ? (
                  <p className="text-sm text-gray-400">Loading categories...</p>
                ) : (
                  <div className="grid grid-cols-2 gap-y-4">
                    {eventTypes.map((category) => (
                      <label
                        key={category.id}
                        className="flex items-center gap-2 text-sm cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={filters.eventTypeIds.includes(category.id)}
                          onChange={() => handleCategoryChange(category.id)}
                          className="w-4 h-4 accent-primary"
                        />
                        {category.name}
                      </label>
                    ))}
                  </div>
                )}
              </section>

              {/* Price */}
              <section className="py-4 border-b border-[#D6D3D1]">
                <h3 className="font-semibold mb-3">Price</h3>

                <input
                  type="range"
                  min="0"
                  max="500"
                  value={filters.maxPrice}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      maxPrice: Number(e.target.value)
                    }))
                  }
                  className="w-full accent-primary cursor-pointer"
                />

                <div className="flex justify-between text-xs mt-2">
                  <span className="text-gray-500">0 EGP</span>
                  <span className="font-medium">
                    Up to {filters.maxPrice} EGP
                  </span>
                </div>

                <label className="flex items-center gap-2 mt-4 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.free}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        free: e.target.checked
                      }))
                    }
                    className="accent-primary w-4 h-4"
                  />
                  Free events only
                </label>
              </section>

              {/* Location */}
              <section className="py-4 border-b border-[#D6D3D1]">
                <h3 className="font-semibold mb-3">Location</h3>

                <div className="relative">
                  <select
                    value={filters.city}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        city: e.target.value
                      }))
                    }
                    className="w-full appearance-none bg-[#F5F5F5] rounded-xl px-3 py-3 text-sm outline-none"
                  >
                    {governorates.map((gov) => (
                      <option key={gov} value={gov}>
                        {gov}
                      </option>
                    ))}
                  </select>

                  <IoChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <label className="flex items-center gap-2 mt-3 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.nearMe}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        nearMe: e.target.checked
                      }))
                    }
                    className="accent-primary w-4 h-4"
                  />
                  Near me
                </label>
              </section>

              {/* Availability */}
              <section className="py-4">
                <h3 className="font-semibold mb-3">Availability</h3>

                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.hideSoldOut}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        hideSoldOut: e.target.checked
                      }))
                    }
                    className="accent-primary w-4 h-4"
                  />
                  Hide sold out
                </label>
              </section>

              {/* Apply */}
              <button
                type="button"
                onClick={handleApply}
                className="w-full bg-primary text-white rounded-full py-3 font-semibold text-sm shadow-md transition-colors"
              >
                Apply
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Welcome;
