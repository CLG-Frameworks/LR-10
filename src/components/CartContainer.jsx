import {useGlobalContext} from "../useGlobalContext.js";
import CartItem from "./CartItem.jsx";

export default function CartContainer () {

    const { cartItems, total, clearCart } = useGlobalContext();

    if (cartItems.length === 0) {
        return (
            <section className='cart'>
                <header>
                    <h2>Your bag</h2>
                    <h4 className='empty-cart'>Cart is empty</h4>
                </header>
            </section>
        );
    }

    return (
        <section className='cart'>
            <header>
                <h2>Your bag</h2>
            </header>
            <div>
                {cartItems.map((item) => {
                    return (
                        <CartItem key={item.id} {...item} />
                    );
                })}
            </div>
            <footer>
                <hr />
                <div className="cart-total">
                    <h4>
                        Total: <span>$ {total}</span>
                    </h4>
                </div>
                <button
                    className='btn clear-btn'
                    onClick={clearCart}
                >
                    Clear cart
                </button>
            </footer>
        </section>
    );
};
