const API_URL = import.meta.env.VITE_API_URL;

async function postAuthRequest(subRoute, authContent) {
    const requestOptions = { 
        method: "POST",
        headers: {}
    }

    if(authContent !== null && authContent !== undefined){
        requestOptions.headers["Content-Type"] = "application/json";
        requestOptions.body = JSON.stringify(authContent);
    }

    const response = await fetch(`${API_URL}/Auth/${subRoute}`, requestOptions);

    const data = await response.json();

    if (!response.ok) {
        const errorMessage = data.errors
            ? Object.values(data.errors)[0][0]
            : data.detail || data.message || JSON.stringify(data);

        throw new Error(errorMessage);
    }

    return data;
}

export const register = (authContent) => postAuthRequest("Register", authContent);
export const login = (authContent) => postAuthRequest("Login", authContent);
export const demoLogin = () => postAuthRequest("DemoLogin");

async function userSettings(method, subRoute = "", authContent = null) {
    const token = localStorage.getItem("token");

    const requestOptions = { 
        method: method,
        headers: {
            "Authorization": `Bearer ${token}`
        }
    }

    if(authContent !== null && authContent !== undefined){
        requestOptions.headers["Content-Type"] = "application/json";
        requestOptions.body = JSON.stringify(authContent);
    }

    const response = await fetch(`${API_URL}/User/${subRoute}`, requestOptions);

    if (response.status === 204){
        return true;
    }

    const data = await response.json();

    if (!response.ok) {
        const errorMessage = data.errors
            ? Object.values(data.errors)[0][0]
            : data.detail || data.message || JSON.stringify(data);

        throw new Error(errorMessage);
    }

    return data;
}

export const updateUser = (authContent) => userSettings("PATCH", "Update", authContent);
export const deleteUser = () => userSettings("DELETE");
export const getUserData = () => userSettings("GET", "Data");