const API_URL = import.meta.env.VITE_API_URL;

export async function fetchCardData(method, subRoute = "", cardId = null, cardContent = null){
    const token = localStorage.getItem("token");
    const route = [API_URL, 'Card', subRoute, cardId].filter(Boolean).join("/");

    const requestOptions = {
        method: method,
        headers: {"Authorization": `Bearer ${token}`}
    }
    
    if (cardContent !== null && cardContent !== undefined){
        requestOptions.headers["Content-Type"] = "application/json";
        requestOptions.body = JSON.stringify(cardContent);
    }

    const response = await fetch(route, requestOptions);

    if (response.status === 204){
        return
    }

    const data = await response.json();

    if (!response.ok){
        const errorMessage = data.errors;
        throw new Error(errorMessage);
    }

    return data;
}

export async function fetchStudyData(method, subRoute = "", cardContent = null){
    const token = localStorage.getItem("token");
    const route = [API_URL, 'Study', subRoute].filter(Boolean).join("/");

    const requestOptions = {
        method: method,
        headers: {"Authorization": `Bearer ${token}`}
    }
    
    if (cardContent !== null && cardContent !== undefined){
        requestOptions.headers["Content-Type"] = "application/json";
        requestOptions.body = JSON.stringify(cardContent);
    }

    const response = await fetch(route, requestOptions);

    if (response.status === 204){
        return
    }

    const data = await response.json();

    if (!response.ok){
        const errorMessage = data.errors;
        throw new Error(errorMessage);
    }

    return data;
}