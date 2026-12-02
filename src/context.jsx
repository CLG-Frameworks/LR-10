import {createContext, useEffect, useReducer} from "react";
import {cartItems} from "./data/data.jsx";
import reducer from "./reducer.jsx";


const API_URL = "https://www.course-api.com/react-useReducer-cart-project";

const AppContext = createContext(null);

const initState = {
    loading: false,
    cartItems: cartItems,
    total: 0,
    amount: 0
};

const AppProvider = ({ children }) => {

    const [state, dispatch] = useReducer(reducer, initState);

    const clearCart = () => {
        dispatch({ type: "CLEAR_CART", payload: [] });
    };

    const removeCartItem = (id) => {
        dispatch({ type: "REMOVE_CART_ITEM", payload: id });
    };

    const increaseCartItem = (id) => {
        dispatch({ type: "INCREASE_CART_ITEM", payload: id });
    };
    const decreaseCartItem = (id) => {
        dispatch({ type: "DECREASE_CART_ITEM", payload: id })
    };

    const fetchData = async () => {
        dispatch({ type: "LOADING" });
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                dispatch({ type: "DISPLAY_ITEMS", payload: cartItems });
                return;
            }
            const data = await response.json();
            dispatch({ type: "DISPLAY_ITEMS", payload: data });
        } catch {
            dispatch({ type: "DISPLAY_ITEMS", payload: cartItems });
        }
    };

    useEffect(() => {
        void fetchData();
    }, []);

    useEffect(() => {
        dispatch({type: "GET_TOTALS"});
    }, [state.cartItems]);

    return (
        <AppContext
            value={{
                ...state,
                clearCart,
                removeCartItem,
                increaseCartItem,
                decreaseCartItem,
            }}
        >
            {children}
        </AppContext>
    );
};

export { AppContext, AppProvider };