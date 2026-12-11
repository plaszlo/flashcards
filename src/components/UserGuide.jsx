export const UserGuide = () => {
    return (
        <div className="max-w-xl mx-auto border border-gray-400 rounded-xl p-2 dark:border-slate-800 dark:ring dark:ring-inset dark:ring-slate-800">
            <h1 className="text-xl font-medium mb-3 dark:text-slate-300">User Guide</h1>

            <div className="mx-3 my-5">
                <h2 className=" text-lg dark:text-slate-300">Cards Management</h2>
                <ul className="list-disc pl-5">
                    <li className="dark:text-slate-300">
                        Add (
                            <span className="inline-flex items-center justify-center mx-px bg-green-700 text-white rounded px-1.5 dark:text-slate-900">
                                <i className="bi bi-plus-lg text-xs [-webkit-text-stroke:0.25px]"></i>
                            </span>
                        ), review or delete (
                           <i className="bi bi-backspace-fill mx-px text-red-700"></i>
                        ) cards.
                    </li>
                    <li className="dark:text-slate-300">Amend cards directly in the
                        <span className="inline-block translate-y-px mx-1 px-2 font-semibold border border-gray-400 rounded-xl dark:border-slate-800 dark:ring dark:ring-inset dark:ring-slate-800">
                            Deck
                        </span> 
                        element by editing their text.
                    </li>
                </ul>
            </div>

            <div className="mx-3 my-5">
                <h2 className="text-lg dark:text-slate-300">Spaced Repetition System</h2>
                <ul className="list-disc pl-5">
                    <li className="dark:text-slate-300">Cards scheduled to be practised periodically.</li>
                    <li className="dark:text-slate-300">
                        Repetition levels, indicated on cards (
                            <span className="text-lime-400">R1</span>
                        ), with increasing intervals.
                    </li>
                </ul>
            </div>

            <div className="mx-3 my-5">
                <h2 className="text-lg dark:text-slate-300">Calendar</h2>
                <ul className="list-disc pl-5">
                    <li className="dark:text-slate-300">
                        View due cards (first 
                            <span className="ml-1 mr-px px-1 rounded-sm inline-flex items-center justify-center bg-sky-100 dark:bg-slate-500">button</span>
                        ) and upcoming cards in the calendar.
                    </li>
                    <li className="dark:text-slate-300">Each day displays the number of cards currently scheduled.</li>
                    <li className="dark:text-slate-300">Select a day to view its cards in the Practice element.</li>
                </ul>
            </div>

            <div className="mx-3 my-5">
            <h2 className="text-lg dark:text-slate-300">Practice</h2>
                <ul className="list-disc pl-5">
                    <li className="dark:text-slate-300">Practise due cards and view upcoming scheduled cards.</li>
                    <li className="dark:text-slate-300">
                        Start (
                            <i className="bi-play-circle align-middle text-lg mx-px text-green-700"></i>
                        ) daily practice sessions, shuffle (
                            <i className="bi bi-arrow-repeat align-middle text-lg text-blue-700"></i>
                        ) cards or reset (
                            <i className="bi bi-arrow-clockwise align-middle text-lg text-red-700"></i>
                        ) session.
                    </li>
                    <li className="dark:text-slate-300">
                        Type the correct terms to progress through the rounds (
                            <i className="bi bi-check-square text-lg mx-px align-middle text-gray-300 dark:text-slate-700"></i>
                        ).
                    </li>
                    <li className="dark:text-slate-300">
                        Submit (
                            <i className="bi-check-circle text-lg mx-px align-middle text-green-700"></i>
                        ) your cards at the end to update their repetition progress.</li>
                </ul>
            </div>

            <div className="mx-3 my-5">
                <h2 className="text-lg dark:text-slate-300">Deck Management</h2>
                <ul className="list-disc pl-5">
                    <li className="dark:text-slate-300">
                        Expand or collapse sub-decks using their count icons (
                            <span className="px-1.5 bg-sky-100 rounded-full dark:bg-slate-500">7</span>
                        ).</li>
                    <li className="dark:text-slate-300">
                        Overdue cards can be rescheduled (
                            <i className="bi bi-calendar-plus text-[17px] mx-px align-middle text-green-700"></i>
                        ) or deleted (
                            <i className="bi bi-trash align-middle text-red-700 rounded-full"></i>
                        ) in lapsed deck.</li>
                </ul>
            </div>

            <div className="mx-3 my-5">
                <h2 className="text-lg dark:text-slate-300">Display &amp; Demo Account</h2>
                <ul className="list-disc pl-5">
                    <li className="dark:text-slate-300">
                        Toggle dark mode - 
                            <i className="bi bi-moon-stars-fill ml-1 dark:text-slate-300"></i>
                    </li>
                    <li className="dark:text-slate-300">Access demo login details - 
                        <span className="rounded-3xl border-2 ml-2 px-2 py-px text-sm dark:text-slate-300">Demo Credentials</span>
                    </li>
                </ul>
            </div>
        </div>
    )
}
