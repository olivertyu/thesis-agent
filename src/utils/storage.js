export function saveToStorage(key, value) {

    let json;

    try {
        if (typeof window === 'undefined') return;  // SSR safety
        json = JSON.stringify(value);
        localStorage.setItem(key, json);
    } catch (err) {
        console.error(`localStorage save failed for ${key}:`, err);
        // Fallback: sessionStorage or truncate data
        if (err.name === 'QuotaExceededError') {
            sessionStorage.setItem(key, json.slice(0, 5e6));  // ~5MB limit
        }
    }
}

export function loadFromStorage(key) {

    const item = localStorage.getItem(key);

    return item ? JSON.parse(item) : null;
}

export function removeFromStorage(key) {

    localStorage.removeItem(key);
}