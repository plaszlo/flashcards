export function getCardLists(cards) {
    const today = getToday();

    const lapsedList = [];
    const activeList = [];
    const completedList = [];

    cards.forEach(card => {
        if (!card.nextReview) {
            completedList.push(card);
            return;
        }

        const reviewDate = card.nextReview.split("T")[0];

        if (reviewDate < today) {
            lapsedList.push(card);
        } else {
            activeList.push(card);
        }
    });

    const calendarDayList = groupCardsByDate(activeList);

    return { lapsedList, activeList, completedList, calendarDayList };
}

function groupCardsByDate(cards) {
        const today = getToday();
        const grouped = new Map();

        for (let i = 0; i <= 21; i++) {
            const date = new Date(`${today}T00:00:00.000Z`);
            date.setUTCDate(date.getUTCDate() + i);

            const dateString = date.toISOString().split("T")[0];

            grouped.set(dateString, []);
        }

        cards.forEach(card => {
            const date = card.nextReview.split("T")[0];

            if (grouped.has(date)) {
                grouped.get(date).push(card);
            }
        });

        return Array.from(grouped, ([date, cards]) => ({
            date,
            cards
        }));
    }

const getToday = () => new Date().toISOString().split("T")[0];