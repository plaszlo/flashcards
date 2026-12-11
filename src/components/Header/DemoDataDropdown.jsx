import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";

export const DemoDataDropdown = ({ onClose }) => {
    const { userData } = useContext(AuthContext);
    const [copiedField, setCopiedField] = useState(null);

    const handleCopy = (text, field) => {
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 1500);
    };

    return (
        <div className="absolute top-0 left-0 z-20 w-max min-w-full rounded-[15px] border-2 bg-gray-100 dark:bg-slate-800 dark:text-slate-300 px-3 pt-0.5 pb-1 shadow-lg">
            <button
                type="button"
                onClick={onClose}
                className="w-full text-left border-b border-gray-300 dark:border-slate-600 pb-0.75 mb-1 cursor-pointer"
            >
                <span className="inline-block -translate-y-px">Demo Credentials</span>
            </button>

            <ul className="">
                {[
                    { key: "name", icon: "bi-person-fill", value: userData.name },
                    { key: "email", icon: "bi-envelope-fill", value: userData.email },
                    { key: "password", icon: "bi-lock-fill", value: "password" },
                ].map(({ key, icon, value }) => (
                    <li 
                        key={key}
                        onClick={() => handleCopy(value, key)}
                        title="Click to copy"
                        className="flex items-center justify-between gap-4 px-1.5 py-0.5 rounded hover:bg-gray-200 dark:hover:bg-slate-700 cursor-pointer"
                    >
                        <span>
                            <i className={`bi ${icon}`} />
                            <span className="ml-1.5">{value}</span>
                        </span>
                        <i 
                            className={`bi ${
                                copiedField === key 
                                    ? "bi-check-lg text-green-600 dark:text-green-400" 
                                    : "bi-copy text-xs opacity-60"
                            }`} 
                        />
                    </li>
                ))}
            </ul>
        </div>
    );
};
