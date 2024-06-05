import MainPageComponent from "./MainPageComponent";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

type MainPageContainerProps = {
  isImageAnalyzingLoading: boolean;
  setIsImageAnalyzingLoading: React.Dispatch<React.SetStateAction<boolean>>;
};

const MainPageContainer = (props: MainPageContainerProps) => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const localURL = "http://127.0.0.1:5000/scoreUi";
  const deployURL = "https://smartui-server.onrender.com/scoreUi";

  var data;

  // Scaffold function to handle the image analyze button click
  const handleImageAnalyzeClick = (
    // setIsImageAnalyzingLoading: (value: boolean) => void,
    selectedImage: File | null
  ) => {
    props.setIsImageAnalyzingLoading(true);

    const formData = new FormData();
    formData.append("image", selectedImage || "");

    axios
      .post(localURL, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => {
        data = response.data;
        props.setIsImageAnalyzingLoading(false);
        console.log(response.data);
        navigate("/report", { state: { data } });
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
      isImageAnalyzingLoading={props.isImageAnalyzingLoading}
      setIsImageAnalyzingLoading={props.setIsImageAnalyzingLoading}
    />
  );
};

export default MainPageContainer;
