import { Button } from "primereact/button";
import { Link, useNavigate } from "react-router";

const Header = () => {
  const navigate = useNavigate();
  return (
    <nav className="w-full bg-[rgb(237,243,255)]   text-[#343a61] p-5 flex justify-between px-7">
      <Link to="/">
        <div className="flex gap-2 ">
          <span className="text-[#343a61]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="#534dfa"
              className="size-6"
            >
              <path
                fillRule="evenodd"
                d="M7.502 6h7.128A3.375 3.375 0 0 1 18 9.375v9.375a3 3 0 0 0 3-3V6.108c0-1.505-1.125-2.811-2.664-2.94a48.972 48.972 0 0 0-.673-.05A3 3 0 0 0 15 1.5h-1.5a3 3 0 0 0-2.663 1.618c-.225.015-.45.032-.673.05C8.662 3.295 7.554 4.542 7.502 6ZM13.5 3A1.5 1.5 0 0 0 12 4.5h4.5A1.5 1.5 0 0 0 15 3h-1.5Z"
                clipRule="evenodd"
              />
              <path
                fillRule="evenodd"
                d="M3 9.375C3 8.339 3.84 7.5 4.875 7.5h9.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-9.75A1.875 1.875 0 0 1 3 20.625V9.375ZM6 12a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H6.75a.75.75 0 0 1-.75-.75V12Zm2.25 0a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75ZM6 15a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H6.75a.75.75 0 0 1-.75-.75V15Zm2.25 0a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75ZM6 18a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H6.75a.75.75 0 0 1-.75-.75V18Zm2.25 0a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75Z"
                clipRule="evenodd"
              />
            </svg>
          </span>
          <h1 className="text-xl font-semibold">Users Billing</h1>
        </div>
      </Link>
      <ul className="flex gap-20  md:gap-10 ">
        <Link to="/about">
          <li className="">About</li>
        </Link>

        <Link to="/blog">
          <li className="">Blog</li>
        </Link>
      </ul>
      <div className="flex gap-7 ">
        <Button
          label="Register"
          className="bg-white py-2 px-5 rounded-2xl text-[#534dfa] cursor-pointer hover:bg-[#534dfa] hover:text-white transition-all ease-in-out
          duration-300 hover:shadow-lg hover:-translate-y-px active:translate-y-0 active:shadow-md"
          onClick={() => navigate("/register")}
        ></Button>
        <Button
          label="Login"
             onClick={() => navigate("/login")}
          className="bg-white py-2 px-5 rounded-2xl text-[#534dfa] cursor-pointer transition-all
    duration-300
    ease-out
    hover:bg-[#534dfa]
    hover:text-white
    hover:shadow-lg
    hover:-translate-y-px
    active:translate-y-0
    active:shadow-md"
        ></Button>
      </div>
    </nav>
  );
};
export default Header;
