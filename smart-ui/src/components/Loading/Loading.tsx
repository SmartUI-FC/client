import "./Loading.css";

type LoadingProps = {
  setIsImageAnalyzingLoading: React.Dispatch<React.SetStateAction<boolean>>;
};

const Loading = ({ setIsImageAnalyzingLoading }: LoadingProps) => {
  return (
    <div className="w-[100svw] h-[100svh] fixed z-20 flex flex-col justify-center items-center bg-[#f1f1f1]">
      {/* Wrapper */}
      <div className="relative">
        {/* <!-- Display SVG --> */}
        <div className="relative">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 576 512"
            className="h-[100px] fill-slate-400"
          >
            <path d="M64 0C28.7 0 0 28.7 0 64V352c0 35.3 28.7 64 64 64H240l-10.7 32H160c-17.7 0-32 14.3-32 32s14.3 32 32 32H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H346.7L336 416H512c35.3 0 64-28.7 64-64V64c0-35.3-28.7-64-64-64H64zM512 64V352H64V64H512z" />
          </svg>
        </div>
        {/* <!-- Magnifier SVG --> */}
        <div className="absolute inset-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
            className="w-[60px] animate-diagonal"
          >
            <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z" />
          </svg>
        </div>
      </div>
      <h2 className="loading-text">Your image is being analyzed</h2>
      <div className="space-x-2 flex">
        <div className="w-4 h-4 bg-black rounded-full dot-1"></div>
        <div className="w-4 h-4 bg-black rounded-full dot-2"></div>
        <div className="w-4 h-4 bg-black rounded-full dot-3"></div>
      </div>

      {/* Cancel button */}
      <button
        className="cancel-button mt-[60px] hover:scale-105 transition ease-in-out duration-300"
        onClick={() => setIsImageAnalyzingLoading(false)}
      >
        Cancel
      </button>
    </div>
  );
};

export default Loading;
