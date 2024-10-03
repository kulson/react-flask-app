import { Navigate, Outlet } from "react-router-dom";
import { get_info } from "../contexts/UserProvider";
import { useState } from "react";

export default function CourseRoute() {
  const [isActivated, setIsActivated] = useState(false);
  const check_activation = async (ev) => {
    ev.preventDefault();
    const result = await get_info();
    console.log(result);
  };
  return isActivated ? <Outlet /> : <Navigate to="/" />;
}
