import { Link } from "react-router-dom";
import "./TopBar.css";

const TopBar = () => {
  return (
    <div className="top-bar-main font-bold px-10">
      <ul>
        <li className="">
          <Link to="/">
            <div className="flex text-4xl">
              Smart <p className="text-[#0049AD]"> UI</p>
            </div>
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default TopBar;
