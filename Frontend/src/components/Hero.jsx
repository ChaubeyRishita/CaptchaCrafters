import { useNavigate } from "react-router-dom";
import { APP_NAME } from "../lib/constants";
import "./hero.css";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <div
      id="hero"
      className="bg-white flex flex-col items-center justify-center gap-8"
    >
      <h3 className="font-bold text-slate-500 text-2xl">{APP_NAME}</h3>
      <p className="font-bold text-5xl md:text-7xl font-caveat">Connecting needs with <span className="highlight">expertise</span></p>
      <p className="font-semibold text-2xl text-slate-500">
        Instantly detect and deter human and automated threats.
      </p>
      <button onClick={() => navigate("/services")} className="bg-primary hover:bg-primary/80 hover:shadow-lg text-gray-200 font-semibold px-8 py-2.5 text-lg rounded-3xl">
        Get Started with {APP_NAME}
      </button>
    </div>
  );
};

export default Hero;
