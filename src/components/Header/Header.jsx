import { useEffect, useState, useContext, useRef } from "react";
import { Link } from "react-router-dom";
import { useLocation } from 'react-router-dom';
import { AuthContext } from "../../context/AuthContext";
import { LoggedInMenu } from "../../components";
import { DemoDataDropdown } from "./DemoDataDropdown";

export const Header = () => {
    const [darkMode, setDarkMode] = useState(false);
    const [showUserPanel, setShowUserPanel] = useState(false);
    const [showCredentials, setShowCredentials] = useState(false);

    const { isLoggedIn, isDemoAccount } = useContext(AuthContext);
    const location = useLocation();
    const containerRef = useRef(null);

    const isSettingsPage = location.pathname === '/settings';

    useEffect(() => {
        document.documentElement.classList.toggle("dark", darkMode);
    }, [darkMode]);

    useEffect(() => {
        if (!showCredentials) return;

        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setShowCredentials(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [showCredentials]);

    return (
        <header className='max-w-7xl mx-auto p-5 dark:bg-slate-950'>
            <div className="p-2 grid grid-cols-[2fr_1fr_2fr] items-center">
                
                {/* Left Column: Flex wrapper prevents Grid from stretching the button */}
                <div className="col-start-1 flex items-center gap-3">
                    {isSettingsPage && (
                        <Link 
                            to="/" 
                            aria-label="Back to home"
                            className="inline-flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 dark:text-slate-300"
                        >
                            <svg 
                                xmlns="http://w3.org" 
                                width="32" 
                                height="32" 
                                viewBox="1.5 1.5 21 21" 
                                fill="none" 
                                stroke="currentColor" 
                                strokeWidth="1" 
                                strokeLinecap="round" 
                                strokeLinejoin="round"
                            >
                                <circle cx="12" cy="12" r="10" />
                                <path d="M16 12H8" />
                                <path d="m12 8-4 4 4 4" />
                            </svg>
                        </Link>
                    )}
                    {isDemoAccount && (
                        <div ref={containerRef} className="relative inline-flex items-center">
                            <button 
                                type="button"
                                onClick={() => setShowCredentials(!showCredentials)}
                                className="rounded-3xl border-2 px-3 py-0.5 text-left cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-800 dark:text-slate-300"
                            >
                                <span className="inline-block -translate-y-px">Demo Credentials</span>
                            </button>

                            {showCredentials && (
                                <DemoDataDropdown onClose={() => setShowCredentials(false)} />
                            )}
                        </div>
                    )}
                </div>

                {/* Center Column */}
                <div className='col-start-2 text-center'>
                    <Link to={"/"} className='text-3xl dark:text-slate-300'>Flashcards</Link>
                </div>

                {/* Right Column */}
                <div className='col-start-3 flex justify-end items-center'>
                    <span 
                        onClick={() => setDarkMode(!darkMode)} 
                        className="inline-flex items-center justify-center leading-none rounded-full px-0.5 py-0.75 mx-3 hover:bg-gray-100 dark:hover:bg-slate-800"
                    >
                        <i className='bi bi-moon-stars-fill px-0.5 -translate-x-px translate-y-px text-[26px] cursor-pointer dark:text-slate-300' />
                    </span>
                    {isLoggedIn ? (
                        <i
                            className="bi bi-person-circle inline-flex items-center justify-center leading-none text-[32px] cursor-pointer rounded-full text-sky-600 hover:bg-sky-50 dark:hover:bg-slate-800"
                            onClick={() => setShowUserPanel(!showUserPanel)}
                        />
                    ) : (
                        <i className='bi bi-person-circle inline-flex items-center justify-center leading-none text-3xl dark:text-slate-300' />
                    )}
                    {showUserPanel && isLoggedIn && <LoggedInMenu /> }
                </div>
            </div>
        </header>
    )
}
