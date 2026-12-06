import { useSelector } from "react-redux";
import { IoIosSearch } from "react-icons/io";
import { BsSliders2 } from "react-icons/bs";
import { IoChevronDown } from "react-icons/io5";
import { useState } from "react";
const Welcome = () => {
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
  const [openFilter, setOpenFilter] = useState(false);
  return (
    <div className="bg-linear-to-r from-[#f9be97] to-[#FFE2D0] p-8 mt-20 text-center rounded-3xl flex flex-col  items-center ">
      <div className="lg:w-[50%] w-[90%]">
        <h2 className="text-4xl text-secondary font-bold">
          Good Morning ,<span className="capitalize">{user.firstName}</span>
        </h2>
        <p className="text-lightbrown  my-3 text-center">
          Discover what's new and exciting, and find endless opportunities to
          make every moment memorable.
        </p>
        <div className="block relative text-secondary ">
          <input
            className="w-full border-none  focus:outline-none py-3 px-9 rounded-3xl bg-white "
            placeholder="Search"
          />
          <IoIosSearch className="absolute top-3 left-2 text-2xl text-lightbrown" />
          <BsSliders2 className="absolute top-3 right-4 text-2xl text-lightbrown" onClick={()=>setOpenFilter(!openFilter)}/>
          {openFilter && (
            <div className="absolute top-15 right-0 z-50 w-full max-w-[380px] text-start  bg-white rounded-xl p-5 shadow-sm border border-[#E5D7CE] text-secondary">
        
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-lg font-semibold">Filters</h2>
                <button className="text-sm text-primary">Reset</button>
              </div>

              <hr className="border-[#D6D3D1]" />

              {/* Date */}
              <section className="py-4 border-b border-[#D6D3D1]">
                <h3 className="font-semibold mb-3">Date</h3>

                <div className="grid grid-cols-2 gap-y-4">
                  {["Any date", "Today", "This week", "This month"].map(
                    (date, i) => (
                      <label
                        key={date}
                        className="flex items-center gap-2 text-sm cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="date"
                          defaultChecked={i === 0}
                          className="w-4 h-4 accent-primary"
                        />
                        {date}
                      </label>
                    )
                  )}
                </div>
              </section>

              {/* Categories */}
              <section className="py-4 border-b border-[#D6D3D1]">
                <h3 className="font-semibold mb-3">Categories</h3>

                <div className="grid grid-cols-2 gap-y-4">
                  {[
                    "Business",
                    "Technical",
                    "Art & Culture",
                    "Social gathering",
                    "Parties",
                    "Sports & Fitness"
                  ].map((category) => (
                    <label
                      key={category}
                      className="flex items-center gap-2 text-sm cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 accent-primary"
                      />
                      {category}
                    </label>
                  ))}
                </div>
              </section>

              {/* Price */}
              <section className="py-4 border-b border-[#D6D3D1]">
                <h3 className="font-semibold mb-3">Price</h3>

                <input
                  type="range"
                  min="0"
                  max="500"
                  defaultValue="150"
                  className="w-full accent-primary cursor-pointer"
                />

                <div className="flex justify-between text-xs mt-2">
                  <span className="text-gray-500">0 EGP</span>
                  <span className="font-medium">Up to 500 EGP</span>
                </div>

                <label className="flex items-center gap-2 mt-4 text-sm cursor-pointer">
                  <input type="checkbox" className="accent-primary w-4 h-4" />
                  Free events only
                </label>
              </section>

              {/* Location */}
              <section className="py-4 border-b border-[#D6D3D1]">
                <h3 className="font-semibold mb-3">Location</h3>

                <div className="relative">
                  <select
                    defaultValue="Cairo"
                    className="w-full appearance-none bg-[#F5F5F5] rounded-xl px-3 py-3 text-sm outline-none"
                  >
                    {governorates.map((gov) => (
                      <option>{gov}</option>
               ))}
                  </select>

                  <IoChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <label className="flex items-center gap-2 mt-3 text-sm cursor-pointer">
                  <input type="checkbox" className="accent-primary w-4 h-4" />
                  Near me
                </label>
              </section>

              {/* Availability */}
              <section className="py-4">
                <h3 className="font-semibold mb-3">Availability</h3>

                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="accent-primary w-4 h-4"
                  />
                  Hide sold out
                </label>
              </section>

              {/* Apply */}
              <button
                type="button"
                className="w-full bg-primary text-white rounded-full py-3 font-semibold text-sm shadow-md  transition-colors"
              >
                Apply
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Welcome
