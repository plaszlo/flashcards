import { useContext } from "react";
import { login as authLogin, demoLogin} from "../../services/authService";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";

export const Login = () => {
    const { login } = useContext(AuthContext);

    async function handleLogin(e){
        e.preventDefault();
        const authDetails = {
            email: e.target.email.value,
            password: e.target.password.value
        }

        try {
            const response = await authLogin(authDetails);
            login(response);
        }
        catch (error) {
            toast.error(error.message);
        }
    }

    async function handleDemoLogin(){
        try {
            const response = await demoLogin();
            login(response);
        }
        catch (error) {
            console.error(error.message);
        }
    }

  return (
    <div className="max-w-xl mx-auto border border-gray-400 rounded-xl p-2 mb-5 dark:border-slate-800 dark:ring dark:ring-inset dark:ring-slate-800">
        <h1 className="font-semibold text-xl mb-5 dark:text-slate-300">Login</h1>
        <div className="grid grid-cols-3 gap-2 items-center pb-5 mb-5 mx-3 border-b border-gray-200 dark:border-b dark:border-gray-800">
            <p className=" dark:text-slate-300">Demo Account</p>
            <div className="flex justify-center">
                <button 
                    className="justify-center w-30 rounded text-xl cursor-pointer text-white bg-sky-600 hover:bg-sky-700 dark:bg-sky-700 dark:hover:bg-sky-800  dark:text-gray-200"
                 onClick={handleDemoLogin}
                >Explore</button>
            </div>
        </div>
        <form onSubmit={handleLogin}>
            <div className="grid grid-cols-4 gap-3.5 mx-3">
                <label htmlFor="email" className="dark:text-slate-300">Email</label>
                <input type="email" id="email" name="email" className=" bg-gray-100 col-span-3 px-1 dark:bg-slate-300" placeholder="Type email here ..." /> { /* do i need all of these type, id, name attributes? */}
                <label htmlFor="password" className="dark:text-slate-300">Password</label>
                <input type="password" id="password" name="password" className=" bg-gray-100 col-span-3 px-1 dark:bg-slate-300" placeholder="Type password here ..."></input>
            </div>
            <div className="text-center my-5">
                <button type="submit" className="w-30 text-xl rounded cursor-pointer bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-700 dark:hover:bg-emerald-800 text-white dark:text-gray-200">Submit</button>
            </div>
        </form>
    </div>
  )
}
