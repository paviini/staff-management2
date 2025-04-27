import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

//Logout Page
const LogoutPage = () => {
  const navigate = useNavigate(); 
  
  //Logout Logic with useEffect
  useEffect(() => {
  
    localStorage.removeItem("token");

    //Redirecting to the home page
    navigate("/");
  }, [navigate]);


  //JSX 
  return (
    <div className="flex justify-center items-center h-screen">
      <h1 className="text-2xl font-semibold">Logging out...</h1>
    </div>
  );
};

export default LogoutPage;
