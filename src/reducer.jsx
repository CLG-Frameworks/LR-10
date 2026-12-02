export default function reducer(state, action) {
    switch (action.type) {
        case 'CLEAR_CART':
            return {
                ...state,
                cartItems: action.payload
            };

        case 'REMOVE_CART_ITEM':
            return {
                ...state,
                cartItems: state.cartItems.filter((item) => item.id !== action.payload)
            };

        case 'INCREASE_CART_ITEM':
           let tempIncreaseCart = state.cartItems.map((item) => {
                if (item.id === action.payload) {
                    return { ...item, amount: item.amount + 1 };
                } else {
                    return item;
                }
           });

           return {
               ...state,
               cartItems: tempIncreaseCart
           };

        case 'DECREASE_CART_ITEM':
            let tempDecreaseCart = state.cartItems.map((item) => {
                if (item.id === action.payload) {
                    return { ...item, amount: item.amount - 1 };
                } else {
                    return item;
                }
            });

            tempDecreaseCart = tempDecreaseCart.filter((item) => item.amount > 0);

            return {
                ...state,
                cartItems: tempDecreaseCart
            };

        case "GET_TOTALS":
            let { total, amount } = state.cartItems.reduce(
                (cartTotal, cartItem) => {
                    cartTotal.total += cartItem.amount * cartItem.price;
                    cartTotal.amount += cartItem.amount;
                    return cartTotal;
                },
                {total: 0, amount: 0}
            );

            total = parseFloat(total.toFixed(2));

            return {...state, total, amount};

        case "LOADING":
            return {...state, loading: true};

        case "DISPLAY_ITEMS":
            return {...state, cartItems: action.payload, loading: false};

        default:
            return state;
    }
}
