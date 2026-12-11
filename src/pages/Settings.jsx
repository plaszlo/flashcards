import { toast } from "react-toastify";
import { updateUser, deleteUser } from "../services/authService";
import { AuthContext } from "../context/AuthContext";
import { useContext, useEffect, useState } from "react";
import { UserGuide } from "../components/UserGuide";

export const Settings = () => {
   const { logout, isDemoAccount, userData, setUserData } = useContext(AuthContext);

   const [nameInput, setNameInput] = useState(userData.name || "");
   const [emailInput, setEmailInput] = useState(userData.email || "");

   async function handleAmend(e){
      e.preventDefault();
      const authDetails = {
         name: e.target.name.value,
         email: e.target.email.value
      }

      try {
         const data = await updateUser(authDetails);
         setUserData(data); 
         toast.success("User details updated successfully");
      } catch (error) {
         toast.error(error.message)
      }
   }

   async function handleDelete(){
      if(isDemoAccount){
         toast.warning("Demo account cannot be deleted 😊")
         return;
      }

      try {
         await deleteUser();
         toast.success("Account is deleted successfully");
         logout();
      } catch (error) {
         toast.error(error.message);
      }
   }

   useEffect(() => {
      setNameInput(userData.name || "");
      setEmailInput(userData.email || "");
   }, [userData]);

   return (
      <main className="max-w-7xl mx-auto p-5 min-h-screen dark:bg-slate-900">
         <div className="max-w-xl mx-auto mb-5 border border-gray-400 rounded-xl p-2 dark:border-slate-800 dark:ring dark:ring-inset dark:ring-slate-800">
            <h1 className="text-xl font-semibold mb-5 dark:text-slate-300 ">Settings</h1>
            <form onSubmit={handleAmend} className='mx-3 border-b border-gray-200 dark:border-b dark:border-slate-800'>
               <div className="grid grid-cols-4 gap-2">
                  <label htmlFor="name" className=" mb-2 dark:text-slate-300">User Name</label>
                  <input value={nameInput} onChange={(e) => setNameInput(e.target.value)} type="text" id="name" className="mb-2 bg-gray-100 col-span-3 px-1 dark:bg-slate-300" />
                  <label htmlFor="email" className=" mb-2 dark:text-slate-300">Email</label>
                  <input value={emailInput} onChange={(e) => setEmailInput(e.target.value)} type="email" id="email" className="mb-2 bg-gray-100 col-span-3 px-1 dark:bg-slate-300" />
               </div>
               <div className="text-center my-5">
                  <button 
                     type="submit"
                     className="justify-center w-30 cursor-pointer rounded text-xl text-white bg-sky-600 hover:bg-sky-700 dark:bg-sky-700 dark:hover:bg-sky-800  dark:text-gray-200"
                  >Amend</button>
               </div>
            </form>

            <div className="grid grid-cols-3 gap-2 items-center mx-3 my-5">
               <p className="text-red-600 dark:text-red-700">Account</p>
               <div className="flex justify-center">
                  <button 
                     className="justify-center w-30 rounded text-xl cursor-pointer text-white bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800 dark:text-gray-200"
                     onClick={handleDelete}
                  >Delete</button>
               </div>
            </div>
         </div>
         <UserGuide />
      </main>
   )
}
