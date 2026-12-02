import { useDeck } from "../../context/CardContext";
import { CompletedDeck, LapsedDeck, DeckCard } from "./";
import { useState } from "react";

export const Deck = () => {
    const { cards } = useDeck();
    const [ showActiveList, setShowActiveList ] = useState(true);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const { completedList, lapsedList, activeList } = cards.reduce(
        (lists, card) => {
            if (card.repetition === 7){
                lists.completedList.push(card);
            } else if (new Date(card.nextReview) < today) {
                lists.lapsedList.push(card);
            } else {
                lists.activeList.push(card);
            }

            return lists;
        },
        {
            completedList: [],
            lapsedList: [],
            activeList: []
        }
    );

    const getCountWidth = (length) => {
        if (length < 100) return 'w-7';
        if (length < 1000) return 'w-9';
        return 'w-11';
    };

  return (
    <div className='border border-gray-400 rounded-xl dark:border-slate-800 dark:ring dark:ring-inset dark:ring-slate-800'>
        <div className="m-2 flex items-center">
            <span className='text-xl font-semibold mr-1.5 dark:text-slate-300'>Deck</span>
            <span className={`bg-gray-200 rounded-full inline-flex items-center justify-center pr-px h-7 ${getCountWidth(cards.length)} dark:bg-gray-400`}>{cards.length}</span>
        </div>

        { lapsedList.length > 0 &&
            <LapsedDeck lapsedList={lapsedList} getCountWidth={getCountWidth}/>
        }

        { (lapsedList.length > 0 || completedList.length > 0) && (
            <div className="border-b border-gray-200 pb-1 m-2 mb-0 dark:border-slate-800">
                <span className="ml-3 dark:text-slate-300">Active Cards</span>
                <span 
                    className={`inline-flex items-center justify-center pr-px h-7 ${getCountWidth(activeList.length)} cursor-pointer bg-sky-100 rounded-full ml-2 hover:bg-[oklch(91%_0.026_236.824)] dark:bg-slate-500 dark:hover:bg-slate-600`}
                    onClick={() => setShowActiveList(!showActiveList)}
                >{activeList.length}</span>
            </div>
        ) }

        { showActiveList && (activeList.toReversed().map(card => (
            <DeckCard key={card.cardId} card={card} status='active'/>
        ))) }

        { completedList.length > 0 &&
            <CompletedDeck list={completedList} getCountWidth={getCountWidth}/>
        }
    </div>
  )
}
