export const loadCartState = () => {
    try {
        const saved = localStorage.getItem("cart");
        if (saved === null) return undefined;
        return JSON.parse(saved);
    } catch (err) {
        return undefined;
    }
};

export const saveCartState = (state: any) => {
    try {
        const serialized = JSON.stringify(state);
        localStorage.setItem("cart", serialized);
    } catch { }
};
