import { Link } from "react-router-dom";
import "./TopBar.css";

const TopBar = () => {
  return (
    <div className="top-bar-main font-bold">
      <ul>
        <li>
          <Link to="/">Smart UI</Link>
        </li>
      </ul>
    </div>
  );
};

export default TopBar;
