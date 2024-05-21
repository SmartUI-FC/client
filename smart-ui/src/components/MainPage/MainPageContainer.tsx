import MainPageComponent from "./MainPageComponent";
import { useState } from "react";
import axios from "axios";

const MainPageContainer = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Scaffold function to handle the image analyze button click
  const handleImageAnalyzeClick = (
    setIsImageAnalyzingLoading: (value: boolean) => void,
    selectedImage: string | null
  ) => {
    setIsImageAnalyzingLoading(true);

    const formData = new FormData();
    formData.append("image", selectedImage || "");

    console.log(formData);

    axios
      .post("https://smartui-server.onrender.com/scoreUi", formData, {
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
