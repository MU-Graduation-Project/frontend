import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useCompleteEventGoerProfileMutation,useGetInterestsQuery } from "../../store/userApi";
import { completeEventGoerSchema } from "../../validation/authSchemas";
import { toast } from "react-toastify";
import { useState } from "react";
import { Link } from "react-router-dom";
import { CiMusicNote1 } from "react-icons/ci";
import { IoColorPaletteOutline } from "react-icons/io5";
import { FaGraduationCap } from "react-icons/fa6";
import { FaRegBuilding } from "react-icons/fa";
import { GiMaterialsScience } from "react-icons/gi";
import { CiFootball } from "react-icons/ci";
import Robot from "../../Images/robot.png"
import JoyStick from "../../Images/JoyStick.png"
import Others from "../../Images/Others.png";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

const CompleteProfileEventGoer = () => {
  const navigate = useNavigate();
    const {
      register,
      handleSubmit,
      watch,
      setValue,
      formState: { errors }
    } = useForm({
      resolver: zodResolver(completeEventGoerSchema),
      defaultValues: {
        city: "",
        interests: [],
        otherInterest: ""
      }
    });
  const [open, setOpen] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState(false);
    const showOther = watch("interests").includes("Other");
    const otherInterest = watch("otherInterest") || "";
  const [completeEventGoerProfile, { isLoading }] =
    useCompleteEventGoerProfileMutation();
const { data: predictions, isLoading: interestsLoading } = useGetInterestsQuery(
  {
    q: otherInterest,
    page: 1,
    limit: 10
  }
);
  // const interestOptions = [
  //   "Technology",
  //   "Music",
  //   "Sports",
  //   "Art",
  //   "Business",
  //   "Education",
  //   "Entertainment",
  //   "Science"
  // ];
const interestOptions = [
  { label: "Technology", icon: <img src={Robot} className="h-5 w-5" /> },
  { label: "Music", icon: <CiMusicNote1 className="h-5 w-5" /> },
  { label: "Sports", icon: <CiFootball className="h-5 w-5" /> },
  { label: "Art", icon: <IoColorPaletteOutline className="h-5 w-5" /> },
  { label: "Business", icon: <FaRegBuilding className="h-5 w-5" /> },
  { label: "Education", icon: <FaGraduationCap className="h-5 w-5" /> },
  {
    label: "Entertainment",
    icon: <img src={JoyStick} className="h-5 w-5" />
  },
  { label: "Science", icon: <GiMaterialsScience className="h-5 w-5" /> },
  { label: "Other", icon: <img src={Others} className="h-5 w-5" /> }
];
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


  const onSubmit = async (formData) => {
    try {
 const finalData = {
   city: formData.city,
   interests: [
     ...formData.interests.filter((item) => item !== "Other"),
     ...(formData.interests.includes("Other") && formData.otherInterest.trim()
       ? [formData.otherInterest.trim()]
       : [])
   ]
 };
      await completeEventGoerProfile(finalData).unwrap();

      toast.success("Profile completed successfully!");
      navigate("/user/userhome");
    } catch (error) {
      toast.error(
        error?.data?.message || "Completing Profile failed. Please try again."
      );
    }
  };
  return (
    <div className="md:w-100 w-80">
      <h1 className="text-[#E77C36] font-semibold text-3xl text-center my-3">
        Tell us what you like !
      </h1>
      <div className="flex justify-center">
        <p className="text-[#7D6B60] text-center w-[290px]">
          We will recommend the suitable events for you
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* <div className="my-2 flex flex-col gap-3">
          <label htmlFor="city">Pick your government</label>
     

          <select
            id="city"
            {...register("city")}
            className="border rounded-lg p-4 w-full bg-[#F7F7F7] border-0"
            placeholder="Your government"
          >
            <option value="">Select your governorate</option>

            {governorates.map((governorate) => (
              <option key={governorate} value={governorate} >
                {governorate}
              </option>
            ))}
          </select>
          {errors.city && <p>{errors.city.message}</p>}
        </div> */}
        <div className="my-2 flex flex-col gap-3">
          <label htmlFor="city">Pick your government</label>

          <div className="relative">
            <input type="hidden" {...register("city")} />

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="flex w-full items-center justify-between rounded-2xl bg-[#F7F7F7] p-4 text-gray-700"
            >
              {watch("city") || "Select your governorate"}

              <MdOutlineKeyboardArrowDown
                className={`text-2xl transition-transform ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>

            {open && (
              <ul className="absolute z-50 mt-2 max-h-64 w-full overflow-y-auto rounded-2xl border border-gray-100 bg-white shadow-lg">
                {governorates.map((governorate) => (
                  <li key={governorate}>
                    <button
                      type="button"
                      onClick={() => {
                        setValue("city", governorate, {
                          shouldValidate: true,
                          shouldDirty: true
                        });
                        setOpen(false);
                      }}
                      className="w-full px-5 py-3 text-left text-[#40352F] transition-colors hover:bg-orange-50 hover:text-[#E77C36]"
                    >
                      {governorate}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {errors.city && (
            <p className="text-sm text-red-500">{errors.city.message}</p>
          )}
        </div>

        <div className="my-4">
          <p className="font-semibold mb-3">Pick interests</p>

          <div className="grid grid-cols-2 gap-3">
            {/* {interestOptions.map((interest) => (
              <label
                key={interest}
                className="group relative inline-flex cursor-pointer items-center gap-2 rounded-xl bg-neutral-100 px-4 py-2.5 text-sm font-medium text-neutral-800 transition-colors select-none hover:bg-orange-50 has-[:checked]:bg-[#E87A3E] has-[:checked]:text-white"
              >
                <input
                  type="checkbox"
                  value={interest}
                  {...register("interests")}
                  className="sr-only" />
                
                {interest}
              </label>
            ))} */}
            {interestOptions.map(({ label, icon }) => (
              <label
                key={label}
                className="group relative inline-flex cursor-pointer items-center gap-2 rounded-xl bg-neutral-100 px-4 py-2.5 text-sm font-medium text-neutral-800 transition-colors select-none hover:bg-orange-50 has-[:checked]:bg-[#E87A3E] has-[:checked]:text-white"
              >
                <input
                  type="checkbox"
                  value={label}
                  {...register("interests")}
                  className="sr-only"
                />
                <span className="shrink-0">{icon}</span>
                <span>{label}</span>
              </label>
            ))}
            {errors.interests && (
              <p className="text-red-500 text-sm">{errors.interests.message}</p>
            )}
            {/* <label className="flex items-center gap-2">
              <input type="checkbox" value="Other" {...register("interests")} />
              Other
            </label> */}
          </div>

          {showOther && (
            <div className="relative mt-3">
              <input
                type="text"
                placeholder="Write your interest..."
                {...register("otherInterest")}
                onFocus={() => setSelectedInterest(false)}
                className="border rounded-lg p-2 w-full"
              />

              {otherInterest.trim().length >= 1 && !selectedInterest && (
                <div className="border rounded-lg mt-1 bg-white shadow-md max-h-40 overflow-y-auto">
                  {interestsLoading ? (
                    <p className="p-2 text-gray-500">Loading...</p>
                  ) : predictions?.length > 0 ? (
                    predictions
                      .filter((item) =>
                        item.name
                          .toLowerCase()
                          .includes(otherInterest.trim().toLowerCase())
                      )
                      .map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setValue("otherInterest", item.name, {
                              shouldValidate: true
                            });
                            setSelectedInterest(true);
                          }}
                          className="block w-full text-left p-2 hover:bg-gray-100"
                        >
                          {item.name}
                        </button>
                      ))
                  ) : (
                    <p className="p-2 text-gray-500">No suggestions found</p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-100 rounded-3xl btn text-white bg-primary text-center p-2 my-1 "
        >
          {isLoading ? "Completing your profile..." : "Continue"}
        </button>
        <br />
        <div className="text-center my-2">
          <Link
            to="/user/userhome"
            className="text-secondary text-center font-semibold"
          >
            Skip for now
          </Link>
        </div>
      </form>
    </div>
  );
};

export default CompleteProfileEventGoer;
