import React, { useState } from "react";
import "./MainPage.css";
import { FaFile } from "react-icons/fa";
import { IoIosClose } from "react-icons/io";
import Loading from "../Loading/Loading";

type MainPageComponentProps = {
  onHandleImageAnaylzing: (
    setIsImageAnalyzingLoading: (value: boolean) => void,
    selectedImage: File | null
  ) => void;
  selectedImage: File | null;
  setSelectedImage: (value: File | null) => void;
};

const MainPageComponent: React.FC<MainPageComponentProps> = ({
  onHandleImageAnaylzing,
  selectedImage,
  setSelectedImage,
}) => {
  const [isImageAnalyzingLoading, setIsImageAnalyzingLoading] =
    useState<boolean>(false);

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
    }
  };

  return (
    <div className="main-page">
      {isImageAnalyzingLoading ? <Loading /> : ""}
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
        <button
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
        </button>
      ) : (
        ""
      )}
    </div>
  );
};

export default MainPageComponent;
