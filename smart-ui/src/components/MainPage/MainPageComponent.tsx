import React, { useState } from "react";
import "./MainPage.css";
import axios from "axios";
import { FaFile } from "react-icons/fa";
import { IoIosClose } from "react-icons/io";

const MainPageComponent = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isImageAnalyzingLoading, setIsImageAnalyzingLoading] = useState<boolean>(false);



  // Scaffold function to handle the image analyze button click
  const handleImageAnalyzeClick = () => {
    console.log("Analyzing image");
    setIsImageAnalyzingLoading(true);

    axios.post("INSERT_ENDPOINT_URL_HERE", {
      image: selectedImage,
    })
    .then((response) => {
      console.log(response);
      setIsImageAnalyzingLoading(false);
    })
    .catch((error) => {
      console.log(error);
    });

    
  };
  

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedImage(URL.createObjectURL(event.target.files[0]));
    }
  };

  return (
    <div className="main-page">
      {selectedImage ? (
        <div style={{position: 'relative'}}>
          <p className="cancel-image hover shadow-md transition ease-in-out hover:scale-110 duration-300" onClick={() => setSelectedImage(null)}><IoIosClose size={30}/></p>{" "}
          <img className="h-[500px]" src={selectedImage} alt="Selected" />
        </div>
      ) : (
        <div className="dotted-square">
          <label htmlFor="file-upload" className="custom-file-upload">
            <p>Select or drag your website image</p>
            <FaFile size={50}/>
            <input
              id="file-upload"
              type="file"
              className="h-full w-full"
              accept="image/*"
              onChange={handleImageUpload}
            />
          </label>
        </div>
      )}
      {selectedImage ? (
        <div className="analyze-image-button hover" onClick={handleImageAnalyzeClick}>
          <div className="button-inner">
            <h2>Analyze website image</h2>
          </div>
        </div>
      ) : ""
      }
    </div>
  );
};

export default MainPageComponent;
