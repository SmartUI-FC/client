import React, { useState } from "react";
import "./MainPage.css";
import { FaFile } from "react-icons/fa";
import { IoIosClose } from "react-icons/io";
import { Link } from "react-router-dom";

type MainPageComponentProps = {
  onHandleImageAnaylzing: (
    setIsImageAnalyzingLoading: (value: boolean) => void,
    selectedImage: string | null
  ) => void;
  selectedImage: string | null;
  setSelectedImage: (value: string | null) => void;
};

const MainPageComponent: React.FC<MainPageComponentProps> = ({
  onHandleImageAnaylzing,
  selectedImage,
  setSelectedImage,
}) => {
  const [isImageAnalyzingLoading, setIsImageAnalyzingLoading] =
    useState<boolean>(false);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      sessionStorage.setItem(
        "selectedImage",
        URL.createObjectURL(event.target.files[0])
      );
      setSelectedImage(URL.createObjectURL(event.target.files[0]));
    }
  };

  return (
    <div className="main-page">
      {selectedImage ? (
        <div style={{ position: "relative" }}>
          <button
            className="cancel-image hover shadow-md transition ease-in-out hover:scale-110 duration-300"
            onClick={() => setSelectedImage(null)}
          >
            <IoIosClose size={30} />
          </button>{" "}
          <img className="h-[500px]" src={selectedImage} alt="Selected" />
        </div>
      ) : (
        <form className="dotted-square">
          <label htmlFor="file-upload" className="custom-file-upload">
            <p>Select or drag your website image</p>
            <FaFile size={50} />
          </label>
          <input
            id="file-upload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
          />
        </form>
      )}
      {selectedImage ? (
        <Link
          to="/report"
          className="analyze-image-button hover"
          onClick={() =>
            onHandleImageAnaylzing(setIsImageAnalyzingLoading, selectedImage)
          }
        >
          <div className="button-inner">
            <h2>
              {isImageAnalyzingLoading ? (
                <p>Image is being analyzed...</p>
              ) : (
                <p>Analyze website image</p>
              )}
            </h2>
          </div>
        </Link>
      ) : (
        ""
      )}
    </div>
  );
};

export default MainPageComponent;
