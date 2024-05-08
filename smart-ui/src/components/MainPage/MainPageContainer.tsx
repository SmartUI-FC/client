import MainPageComponent from "./MainPageComponent";
import axios from "axios";

const MainPageContainer = () => {

  // Scaffold function to handle the image analyze button click
  const handleImageAnalyzeClick = (setIsImageAnalyzingLoading: (value: boolean) => void, selectedImage: string | null) => {
    setIsImageAnalyzingLoading(true);

    axios.post("INSERT_ENDPOINT_URL_HERE", {
      image: selectedImage,
    })
    .then((response) => {
      setIsImageAnalyzingLoading(false);
    })
    .catch((error) => {
      console.log(error);
    });

    
  };

  return <MainPageComponent onHandleImageAnaylzing={handleImageAnalyzeClick} />;
};

export default MainPageContainer;
