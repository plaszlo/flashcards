import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export const LoggedInMenu = () => {
    const { logout } = useContext(AuthContext);

    const navigate = useNavigate();

  return (
    <div className="flex items-center pt-0.5">
        <button 
            className="w-20 px-2.5 -translate-y-px py-0.5 ml-3 cursor-pointer rounded-full border-2 text-sky-600 hover:bg-sky-50 dark:hover:bg-slate-800"
            onClick={() => navigate("/settings")}
        >
            <span className="inline-block -translate-y-px">Settings</span>
        </button>
        <button 
            className="w-20 px-2.5 -translate-y-px py-0.5 ml-3 cursor-pointer rounded-full border-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
            onClick={logout}
        >
            <span className="inline-block -translate-y-px">Logout</span>
        </button>
    </div>
  )
}
