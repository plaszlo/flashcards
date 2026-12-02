import { useState } from "react";
import { DeckCard } from './DeckCard';

export const CompletedDeck = ({list, getCountWidth}) => {
    const [showList, setShowList] = useState(false);

  return (
    <div>
        <div className="border-b border-gray-200 pb-1 m-2 mb-0 dark:border-b dark:border-gray-800">
            <span className="ml-3 dark:text-slate-300">Competed Cards</span>
            <span 
                onClick={() => setShowList(!showList)} 
                className={`inline-flex items-center justify-center pr-px h-7 ${getCountWidth(list.length)} bg-green-100 rounded-full ml-2 cursor-pointer hover:bg-[#cdebd5] dark:bg-[rgb(98,142,110)] dark:hover:bg-[oklch(50.5%_0.062_145)]`}
            >{list.length}</span>
        </div>
        { showList && (
                list.map(card => (
                    <DeckCard key={card.cardId} card={card} status='completed'/>
                ))
            ) 
        }
    </div>
  )
}