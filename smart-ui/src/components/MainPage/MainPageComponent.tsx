import React, { useState } from "react";
import "./MainPage.css";
import { FaFile } from "react-icons/fa";
import UserAttentionRetainer from "../UserAttentionRetainer/UserAttentionRetainer";

const MainPageComponent = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedImage(URL.createObjectURL(event.target.files[0]));
    }
  };

  return (
    <div className="main-page">
      {selectedImage ? (
        <div>
          <p onClick={() => setSelectedImage(null)}>X</p>{" "}
          <img className="h-[500px]" src={selectedImage} alt="Selected" />
        </div>
      ) : (
        <div className="dotted-square">
          <label htmlFor="file-upload" className="custom-file-upload">
            <p>Select or drag your website image</p>
            <FaFile size={50} />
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
    </div>
  );
};

export default MainPageComponent;
