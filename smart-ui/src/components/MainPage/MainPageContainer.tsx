import MainPageComponent from "./MainPageComponent";
import { useState } from "react";
import axios from "axios";

const MainPageContainer = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const localURL = "http://127.0.0.1:5000/scoreUi";
  const deployURL = "https://smartui-server.onrender.com/scoreUi";

  // Scaffold function to handle the image analyze button click
  const handleImageAnalyzeClick = (
    setIsImageAnalyzingLoading: (value: boolean) => void,
    selectedImage: File | null
  ) => {
    setIsImageAnalyzingLoading(true);

    const formData = new FormData();
    formData.append("image", selectedImage || "");

    axios
      .post(deployURL, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => {
        console.log(response.data);
        setIsImageAnalyzingLoading(false);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <MainPageComponent
      onHandleImageAnaylzing={handleImageAnalyzeClick}
      selectedImage={selectedImage}
      setSelectedImage={setSelectedImage}
    />
  );
};

export default MainPageContainer;
