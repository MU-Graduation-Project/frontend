

import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useLoginMutation } from "../../store/authApi";
import { applyAuthCredentials } from "../../store/authSlice";
import { loginSchema } from "../../validation/authSchemas";
import GoogleAuthButton from "../../components/auth/GoogleAuthButton";
import { IoEyeOutline } from "react-icons/io5";
import { IoEyeOffOutline } from "react-icons/io5";
import { useCallback, useState } from "react";
function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [login, { isLoading }] = useLoginMutation();
const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: location.state?.email || "",
      password: ""
    }
  });

  const handleAuthSuccess = useCallback(() => {
    toast.success("Welcome");
    navigate("/user/userhome");
  }, [navigate]);

  const onSubmit = async (formData) => {
    try {
      const response = await login(formData).unwrap();

      if (!applyAuthCredentials(dispatch, response)) {
        toast.error(response?.message || "Invalid login response.");
        return;
      }

      handleAuthSuccess();
    } catch (error) {
      toast.error(
        error?.data?.message ||
          "Login failed. Please check your email and password."
      );
    }
  };

  return (
    <div>
      <div className="text-center w-[290px] md:w-[350px] mb-5">
        <h1 className="text-[#E77C36] font-semibold text-3xl text-center my-3">
          ًWelcome Back !
        </h1>
        <p className="text-[#7D6B60] text-center">
          Your next great experience starts right where you left off.
        </p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-px">
          <label htmlFor="email" className="my-2 text-sm">
            Email
          </label>

          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            {...register("email")}
            className={`border rounded-lg w-full p-2 focus:outline-none focus:border-2
${errors.email ? "border-red-500 focus:border-red-500" : "border-bordergrey focus:border-lightorange"}`}
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>
        <div className="flex flex-col gap-px relative">
          <label htmlFor="password" className="my-2 text-sm ">
            Password
          </label>
          {showPassword ? (
            <IoEyeOffOutline
              onClick={() => setShowPassword(false)}
              className="absolute text-bordergrey right-5 top-12 text-2xl cursor-pointer"
            />
          ) : (
            <IoEyeOutline
              onClick={() => setShowPassword(true)}
              className="absolute text-bordergrey right-5 top-12 text-2xl cursor-pointer"
            />
          )}
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            {...register("password")}
            className={`rounded-lg w-full p-2 focus:outline-none focus:border-2
${errors.password ? "border-1 border-red-500 focus:border-red-500" : " border-1 border-bordergrey focus:border-lightorange"}`}
          />
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">
              {errors.password.message}
            </p>
          )}
        </div>
        <div className="text-right">
          <Link
            to="/auth/forgot-password"
            className="text-sm text-[#7D6B60] text-right "
          >
            forgot password?
          </Link>
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2 text-background font-[500] bg-primary my-5 rounded-3xl"
        >
          {isLoading ? "Logging In..." : "Log In"}
        </button>
      </form>
      <div className="relative flex items-center justify-center ">
        <div className="absolute bg-[#3B3029] w-full h-[1px]"></div>

        <span className="relative bg-white px-2 z-10 text-xs">Or</span>
      </div>
      <GoogleAuthButton onSuccess={handleAuthSuccess} disabled={isLoading} />
      <div className="text-center">
        <Link to="/auth/register" className="text-xs  ">
          Don’t have an account? Sign In
        </Link>
      </div>
    </div>
  );
}

export default Login;
