import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { fetchCardData } from "../services/cardService";
import { getCardLists } from "../utils/cardProcessor";
import { AuthContext } from "./AuthContext";

const CardContext = createContext();

export const CardProvider = ({children}) => {
	const [cards, setCards] = useState([]);
	const [selectedDayIndex, setSelectedDayIndex] = useState(0);

	const { isLoggedIn } = useContext(AuthContext);
	const { lapsedList, activeList, completedList, calendarDayList } = useMemo(() => getCardLists(cards), [cards]);
	
	useEffect(() => {
        if (!isLoggedIn) {
            setCards([]);
            return;
        }

        async function loadCards(){
            try {
                const data = await fetchCardData("GET");
                setCards(data);
            } catch (error) {
                console.error(error);
            }
        }
        loadCards();
    }, [isLoggedIn]);

	async function addCard(cardContent){
		try {
			const card = await fetchCardData("POST", "", null, cardContent);
			setCards(prevCards => [...prevCards, card]);
		} catch (error) {
			console.error(error);
		}
	}

	async function removeCard(cardId){
		try {
			await fetchCardData("DELETE", "", cardId);

			const updatedList = cards.filter(card => 
				card.cardId !== cardId);
			setCards(updatedList);
		} catch (error) {
			console.error(error);
		}
	}

	async function updateCard(cardId, cardContent){
		try {
			await fetchCardData("PATCH", "", cardId, cardContent);

			const updatedList = cards.map(card => 
				card.cardId === cardId
				? { ...card, ...cardContent}
				: card
			);

			setCards(updatedList);
		} catch (error) {
			console.error(error);
		}
	}

	function removeLapsed(lapsedIds) {
		setCards(prevCards =>
			prevCards.filter(card => !lapsedIds.includes(card.cardId))
		);
	}

	function bulkUpdateCards(updates){
		const updateMap = new Map(
			updates.map(update => [update.cardId, update])
		);

		setCards(prev => prev.map(card => {
			const update = updateMap.get(card.cardId);

			return update
				? {
					...card, 
					nextReview: update.nextReview,
					repetition: update.repetition,
					lastReview: update.lastReview
				 }
				: card;
		}));
	}

	const value = {
		cards,
		selectedDayIndex,
		lapsedList, 
		activeList, 
		completedList, 
		calendarDayList,
		setSelectedDayIndex,
		addCard,
		removeCard,
		updateCard,
		removeLapsed,
		bulkUpdateCards
	};
	
	return (
		<CardContext.Provider value={value}>
			{children}
		</CardContext.Provider>
	);
}

export const useDeck = () => useContext(CardContext);