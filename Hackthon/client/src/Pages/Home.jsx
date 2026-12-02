import React from "react";
import { useNavigate } from "react-router-dom";
import Techkriti3DRoom from "../Components/Techkriti3DRoom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <main id="home">
      <Techkriti3DRoom onRegisterClick={() => navigate("/register")} />
    </main>
  );
};

export default Home;
