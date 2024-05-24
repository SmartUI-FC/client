import { useState } from "react";
import MainPageContainer from "../components/MainPage/MainPageContainer";
import TopBar from "../components/TopBar/TopBar";
import Loading from "../components/Loading/Loading";

const MainPageScreen = () => {
  const [isImageAnalyzingLoading, setIsImageAnalyzingLoading] =
    useState<boolean>(false);

  return (
    <div className="main-page-container">
      {isImageAnalyzingLoading ? (
        <Loading setIsImageAnalyzingLoading={setIsImageAnalyzingLoading} />
      ) : (
        <>
          <TopBar />
          <MainPageContainer
            isImageAnalyzingLoading={isImageAnalyzingLoading}
            setIsImageAnalyzingLoading={setIsImageAnalyzingLoading}
          />
        </>
      )}
    </div>
  );
};

export default MainPageScreen;
