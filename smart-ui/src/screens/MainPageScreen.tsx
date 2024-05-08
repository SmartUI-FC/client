import MainPageContainer from "../components/MainPage/MainPageContainer";
import TopBar from "../components/TopBar/TopBar";

const MainPageScreen = () => {

  return (
    <div className="main-page-container">
      <TopBar />
      <MainPageContainer/>
    </div>
  );
};

export default MainPageScreen;
