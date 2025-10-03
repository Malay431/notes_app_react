import React from "react";
import { NavLink } from "react-router-dom";

const SideBar = () => {
    const getStyle = ({isActive})=>{
        return isActive ? "flex align-center gap-1 p-2 bg-indigo-400 rounded-r-full" : "flex align-center gap-1 p-2 hover:bg-blue-400"
    }
  return (
    <aside className="flex flex-col gap-4 border-r-4 border-gray-200 h-screen w-[150px] p-3">
      <NavLink className={getStyle} to="/">
        <span className="material-symbols-outlined">home</span>
        <span>Home</span>
      </NavLink>
      <NavLink className={getStyle} to="/archive">
        <span className="material-symbols-outlined">archive</span>
        <span>Archive</span>
      </NavLink>
      <NavLink className={getStyle} to="/important">
        <span className="material-symbols-outlined">label_important</span>
        <span>Important</span>
      </NavLink>
      <NavLink className={getStyle}  to="/bin">
        <span className="material-symbols-outlined">delete</span>
        <span>bin</span>
      </NavLink>
    </aside>
  );
};

export default SideBar;
