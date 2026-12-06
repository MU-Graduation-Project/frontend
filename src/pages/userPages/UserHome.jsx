import UserNavbar from "../../components/common/UserNavbar"
import Welcome from "../../components/userView/Welcome"
import TrendingEvents from '../../components/HomeSections/TendingEvents'
import NextExperience from '../../components/HomeSections/NextExperience'
import Questions from '../../components/HomeSections/Questions'
import RecommendedForYou from "../../components/userView/RecommendedForYou"
const UserHome = () => {
  return (
    <div>
      <UserNavbar />
      <div className="px-3 xl:px-12">
        <Welcome />
        <TrendingEvents />
        <RecommendedForYou />
        <NextExperience />
        <div className="bg-[#F8F2EE] w-screen relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw]  py-6 my-4">
          <div className="container mx-auto px-3 xl:px-12">
            <Questions />
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserHome
