import { lazy, Suspense, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import CheckAuth from "./components/common/CheckAuth";
import AuthLayout from "./layouts/AuthLayout";
import MainLayout from "./layouts/MainLayout";
import { useCheckAuthQuery } from "./store/authApi";
import { useDispatch, useSelector } from "react-redux";
import { setCredentials } from "./store/authSlice";
import GuestRoute from "./components/common/GuestRoute";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/auth/Login"));
const Register = lazy(() => import("./pages/auth/Register"));
const VerifyEmail = lazy(() => import("./pages/auth/VerifyEmail"));
const ForgotPassword = lazy(() => import("./pages/auth/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/auth/ResetPassword"));
const ServiceProviderOnboardingFirst = lazy(
  () => import("./pages/auth/ServiceProviderOnboardingFirst")
);
const ServiceProviderOnboardingInside = lazy(
  () => import("./pages/userPages/ServiceProviderOnboardingInside")
);
const UserProfile = lazy(() => import("./pages/userPages/UserProfile"));
const ChangePassword = lazy(() => import("./pages/userPages/ChangePassword"));
const OrganizerProfile = lazy(
  () => import("./pages/organizerPages/OrganizerProfile")
);
const PartnerProfile = lazy(
  () => import("./pages/partnerPages/PartnerProfile")
);
const PartnerStatus = lazy(() => import("./pages/partnerPages/PartnerStatus"));
const AdminProfile = lazy(() => import("./pages/adminPages/AdminProfile"));
const AdminServiceProviders = lazy(
  () => import("./pages/adminPages/AdminServiceProviders")
);

const EventPlan = lazy(() => import("./pages/organizerPages/EventPlan"));
const UnAuth = lazy(() => import("./pages/UnAuth"));
const Choice = lazy(() => import("./pages/auth/Choice"));
const CompleteProfileEventGoer = lazy(
  () => import("./pages/auth/CompleteProfileEventGoer")
);
const Recommendations = lazy(() => import("./pages/userPages/Recommendations"));
const EventDetails = lazy(() => import("./pages/userPages/EventDetails"));
const UserHome = lazy(() => import("./pages/userPages/UserHome"));
const Cat = lazy(() => import("./pages/organizerPages/Cat/Cat"));
const EventsByCategory = lazy(
  () => import("./pages/userPages/EventsByCategory")
);
function App() {
  const dispatch = useDispatch();
  const { data, isLoading, isFetching } = useCheckAuthQuery();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!isLoading && !isFetching) {
      if (data?.user && data?.tokens?.accessToken) {
        dispatch(
          setCredentials({
            user: data.user,
            accessToken: data.tokens.accessToken
          })
        );
      }
    }
  }, [data, isLoading, isFetching, dispatch]);

  // const authLoading = isLoading || isFetching;
  const authLoading =
    isLoading || isFetching || (data?.user && !isAuthenticated);
console.log({
  authLoading,
  isLoading,
  isFetching,
  isAuthenticated,
  user
});
  return (
    <div className="app">
      <ToastContainer />
      <div className="flex  min-h-screen overflow-hidden justify-center ">
        <Suspense fallback={<div className="p-6">Loading...</div>}>
          <Routes>
            {/* Home */}
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="/unauthorized" element={<UnAuth />} />
              <Route
                path="/user/event-details/:id"
                element={<EventDetails />}
              />
              <Route
                path="/user/category/:categoryId"
                element={<EventsByCategory />}
              />
            </Route>

            {/* Auth Routes */}
            <Route
              path="/auth"
              element={
                <GuestRoute
                  isAuthenticated={isAuthenticated}
                  isLoading={authLoading}
                  user={user}
                >
                  <AuthLayout />
                </GuestRoute>
              }
            >
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="/auth/verify-email" element={<VerifyEmail />} />
              <Route
                path="/auth/forgot-password"
                element={<ForgotPassword />}
              />
              <Route path="/auth/reset-password" element={<ResetPassword />} />
              <Route path="/auth/reset-password" element={<ResetPassword />} />
              <Route path="/auth/choice" element={<Choice />} />
              <Route
                path="/auth/completeEventGoerProfile"
                element={<CompleteProfileEventGoer />}
              />
              <Route
                path="/auth/become-partner"
                element={<ServiceProviderOnboardingFirst />}
              />
            </Route>

            {/* Service Provider Onboarding (Organized alongside Auth, Protected for Authenticated USER) */}
            {/* <Route
              element={
                <CheckAuth
                  isAuthenticated={isAuthenticated}
                  user={user}
                  isLoading={authLoading}
                >
                  <MainLayout />
                </CheckAuth>
              }
            >
              <Route
                path="/user/become-partner"
                element={<ServiceProviderOnboarding />}
              />
            </Route> */}

            {/* User */}
            <Route
              path="/user"
              element={
                <CheckAuth
                  isAuthenticated={isAuthenticated}
                  user={user}
                  isLoading={authLoading}
                >
                  <MainLayout />
                </CheckAuth>
              }
            >
              <Route path="profile" element={<UserProfile />} />
              <Route path="userhome" element={<UserHome />} />
              <Route path="recommendations" element={<Recommendations />} />
              <Route path="event-details/:id" element={<EventDetails />} />
              <Route path="change-password" element={<ChangePassword />} />
              <Route path="partner-pending" element={<PartnerStatus />} />
              <Route
                path="become-partner"
                element={<ServiceProviderOnboardingInside />}
              />
            </Route>

            {/* Organizer */}
            <Route
              path="/organizer"
              element={
                <CheckAuth
                  isAuthenticated={isAuthenticated}
                  user={user}
                  isLoading={authLoading}
                >
                  <MainLayout />
                </CheckAuth>
              }
            >
              <Route path="profile" element={<OrganizerProfile />} />
              <Route path="plan" element={<EventPlan />} />
              <Route path="cat" element={<Cat />} />
            </Route>

            {/* Partner */}
            <Route
              path="/partner"
              element={
                <CheckAuth
                  isAuthenticated={isAuthenticated}
                  user={user}
                  isLoading={authLoading}
                >
                  <MainLayout />
                </CheckAuth>
              }
            >
              <Route path="profile" element={<PartnerProfile />} />
            </Route>

            {/* Admin */}
            <Route
              path="/admin"
              element={
                <CheckAuth
                  isAuthenticated={isAuthenticated}
                  user={user}
                  isLoading={authLoading}
                >
                  <MainLayout />
                </CheckAuth>
              }
            >
              <Route path="profile" element={<AdminProfile />} />
              <Route
                path="service-providers"
                element={<AdminServiceProviders />}
              />
            </Route>
          </Routes>
        </Suspense>
      </div>
    </div>
  );
}

export default App;
