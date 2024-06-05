import "./Loading.css";

type LoadingProps = {
  setIsImageAnalyzingLoading: React.Dispatch<React.SetStateAction<boolean>>;
};

const Loading = ({ setIsImageAnalyzingLoading }: LoadingProps) => {
  return (
    <div className="h-full flex flex-col justify-center items-center loading-main">
      <span className="loader"></span>
      <h2 className="loading-text font-bold">Your image is being analyzed</h2>

      <button
        className="cancel-button mt-[30px] hover:scale-105 transition ease-in-out duration-300"
        onClick={() => setIsImageAnalyzingLoading(false)}
      >
        Cancel
      </button>
    </div>
  );
};

export default Loading;
