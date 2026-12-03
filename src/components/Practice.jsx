import { useRef, useState, useEffect } from "react";
import { PracticeCard } from "./PracticeCard";
import { useDeck } from "../context/CardContext";
import { fetchStudyData } from "../services/cardService";

import practiceRoundSFX from '../assets/practice_round.mp3';
import practiceCompleteSFX from '../assets/practice_complete.mp3';

const REPETITION_COUNT_LEVELS = {
        0: 'text-lime-400',
        1: 'text-emerald-400',
        2: 'text-cyan-400',
        3: 'text-blue-400',
        4: 'text-violet-400'
}

//TODO: Move to card utils?
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

export const Practice = () => {
    const { dailyList, selectedDayIndex, bulkUpdateCards } = useDeck();
    const [localDailyList, setLocalDailyList] = useState(dailyList);
    const [practiseRound, setPractiseRound] = useState(0);
    const [practisedCards, setPractisedCards] = useState(new Set());
    const [practiceStatus, setPracticeStatus] = useState(
        dailyList.length > 0 ? 'READY' : 'FORBIDDEN'
    );

    const audioRef = useRef({
        practiceRoundSFX: new Audio(practiceRoundSFX),
        practiceCompleteSFX: new Audio(practiceCompleteSFX)
    })

    const dailyListUpdate = dailyList.map(card => ({
        cardId: card.cardId,
        repetition: card.repetition,
        lastReview: card.lastReview,
        nextReview: card.nextReview
    }));

    async function handleWordsSubmit(){
        setPractiseRound(0);
        setPractisedCards(new Set());
        try {
            const updates = await fetchStudyData("PATCH", "Schedule", dailyListUpdate);
            bulkUpdateCards(updates);
            setPracticeStatus('FORBIDDEN');
        } catch (error) {
            console.error(error);
        } 
    }

    // Declared BEFORE currentControl uses it
    const PRACTICE_CONTROLS = {
        FORBIDDEN: {
            icon: 'bi-play-circle',
            color: 'text-gray-300 dark:text-slate-700',
        },
        READY: {
            icon: 'bi-play-circle',
            color: 'text-green-700 hover:drop-shadow-[0_0_10px_rgba(80,230,80,0.9)]',
            action: () => setPracticeStatus('IN_PROGRESS'),
        },
        IN_PROGRESS: {
            icon: 'bi-pause-circle',
            color: 'text-yellow-300 hover:drop-shadow-[0_0_10px_rgba(230,230,80,0.9)]',
            action: () => setPracticeStatus('READY'), // or 'PAUSED' if you add a paused state later
        },
        COMPLETED: {
            icon: 'bi-check-circle',
            color: 'text-green-700 hover:drop-shadow-[0_0_10px_rgba(80,230,80,0.9)]',
            action: handleWordsSubmit,
        },
    };

    const currentControl = PRACTICE_CONTROLS[practiceStatus]
        ?? PRACTICE_CONTROLS.FORBIDDEN;

    // Handle round progression & completion
    useEffect(() => {
        if (
            localDailyList.length > 0 &&
            practisedCards.size === localDailyList.length
        ) {
            if (practiseRound === 0) {
                setPractisedCards(new Set());
                setPractiseRound(1);
                audioRef.current.practiceRoundSFX.currentTime = 0;
                audioRef.current.practiceRoundSFX.play();
            } else if (practiseRound === 1) {
                setPractiseRound(2);
                setPracticeStatus('COMPLETED');
                audioRef.current.practiceCompleteSFX.currentTime = 0;
                audioRef.current.practiceCompleteSFX.play();
            }
        }
    }, [practisedCards, localDailyList.length, practiseRound]);

    useEffect(() => {
        setLocalDailyList(dailyList);
        setPractiseRound(0);
        setPractisedCards(new Set());
        setPracticeStatus(dailyList.length > 0 && selectedDayIndex === 0 ? 'READY' : 'FORBIDDEN');
        // console.log(dailyListWithData);
    }, [dailyList, selectedDayIndex]);

  return (
    <div className="border border-gray-400 rounded-xl py-1 mb-10 dark:border-slate-800 dark:ring dark:ring-inset dark:ring-slate-800">
        <div className="grid grid-cols-3 items-center">
            <div className="flex items-center">
                <span className="text-xl font-semibold p-2 dark:text-slate-300">Practice</span>
                <i
                    onClick={currentControl.action}
                    className={`bi ${currentControl.icon} text-2xl ${
                        currentControl.action ? 'cursor-pointer' : ''
                    } ${currentControl.color}`}
                />
                <i 
                    onClick={() => setLocalDailyList(shuffle([...localDailyList]))} 
                    className={`bi bi-arrow-repeat text-[30px] ml-2 ${practiceStatus === 'FORBIDDEN'
                        ? 'text-gray-300 dark:text-slate-700'
                        : 'cursor-pointer text-blue-700 hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.9)]'
                    }`}
                />
            </div>
            <div className="justify-self-center">
                {[...Array(2)].map((_, index) => (
                    <i
                        key={index}
                        className={`bi bi-check-square text-2xl mr-2 ${
                            index < practiseRound
                                ? "text-green-700"
                                : "text-gray-300 dark:text-slate-700"
                        }`}
                    />
                ))}
            </div>
        </div>
        {practiceStatus === 'IN_PROGRESS' ? (
            localDailyList.map(card => (
                <PracticeCard 
                    key={card.cardId}
                    card={card} 
                    isPractised={practisedCards.has(card.cardId)}
                    onPractised={(cardId) => {
                        setPractisedCards(prev => new Set(prev).add(cardId));
                    }}
                />
            ))
        ) : (
            localDailyList.map(card => (
                <div className="p-2 flex gap-2.5" key={card.cardId}>
                    <span 
                        className={`flex justify-between items-center p-1 rounded w-1/2 h-fit ${
                            practiceStatus === 'COMPLETED'
                                ? 'bg-emerald-100 dark:bg-mist-500'
                                : 'bg-sky-100 dark:bg-slate-500'
                        }`}
                    >
                        <span>{card.term}</span>
                        <span className={REPETITION_COUNT_LEVELS[card.repetition]}>R{card.repetition}</span>
                    </span>
                    <span 
                        className={`p-1 rounded w-1/2 ${
                                practiceStatus === 'COMPLETED'
                                    ? 'bg-emerald-100 dark:bg-mist-500'
                                    : 'bg-sky-100 dark:bg-slate-500'
                            }`}
                    >
                        {card.definition}
                    </span>
                </div>
            ))
        )}
    </div>
  )
}
