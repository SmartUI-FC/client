import "./MainPage.css";
import React, { useState } from "react";
import { FaFileImage } from "react-icons/fa";
import { IoIosClose } from "react-icons/io";

type MainPageComponentProps = {
  onHandleImageAnaylzing: (selectedImage: File | null) => void;
  selectedImage: File | null;
  setSelectedImage: (value: File | null) => void;
  isImageAnalyzingLoading: boolean;
  setIsImageAnalyzingLoading: React.Dispatch<React.SetStateAction<boolean>>;
};

const MainPageComponent: React.FC<MainPageComponentProps> = ({
  onHandleImageAnaylzing,
  selectedImage,
  setSelectedImage,
  isImageAnalyzingLoading,
}) => {
  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (event.target.files && event.target.files[0]) {
      const file = await fetch(URL.createObjectURL(event.target.files[0]))
        .then((res) => res.blob())
        .then(
          (blob) =>
            new File([blob], event.target.files[0].name, { type: blob.type })
        );
      sessionStorage.setItem("selectedImage", URL.createObjectURL(file));
      setSelectedImage(file);
      const timer = setTimeout(() => {
        document
          .getElementById("analyze-button")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 0);
      return () => clearTimeout(timer);
    }
  };

  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="main-page">
      <div className="text-center">
        <h1 className="text-4xl font-bold">
          <span className="text-[#0049AD] font-bold">UI Scorer</span> for Web
          Pages
        </h1>{" "}
        <h2 className="text-xl font-normal mt-5">
          Analyze and score your website images with AI
        </h2>
      </div>
      {selectedImage ? (
        <div style={{ position: "relative" }}>
          <button
            className="cancel-image hover shadow-md transition ease-in-out hover:scale-110 duration-300"
            onClick={() => setSelectedImage(null)}
          >
            <IoIosClose size={30} />
          </button>{" "}
          <img
            className="h-[500px]"
            src={URL.createObjectURL(selectedImage)}
            alt="Selected"
          />
        </div>
      ) : (
        <form className="dotted-square drag-button hover:scale-105 transition ease-in-out duration-300">
          <label htmlFor="file-upload" className="custom-file-upload text-md">
            <p className="font-light">Select your image file</p>
            <FaFileImage size={35} />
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
        isLoading ? (
          <span className="loading-icon"></span>
        ) : (
          <button
            id="analyze-button"
            className="analyze-image-button hover shadow-md transition ease-in-out hover:scale-110 duration-300"
            onClick={() => {
              setIsLoading(true);
              setTimeout(() => {
                onHandleImageAnaylzing(selectedImage);
                setIsLoading(false);
              }, 1300);
            }}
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
          </button>
        )
      ) : (
        ""
      )}
    </div>
  );
};

export default MainPageComponent;
