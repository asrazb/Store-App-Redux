import { createContext, useContext, useReducer } from "react"
import { sumProducts } from "../helpers/helper";

const CartContext = createContext();

const initialState = {
    selectedItems: [],
    //total number of all selected products
    itemsCounter: 0,
    // total price of all selected products
    total: 0,
    //if user had payed
    checkout: false
};

const reducer = (state, action) => {
    switch (action.type) {
        case "ADD_ITEM":
            //state.selectedItems = initialState.selectedItems
            //action.payload = value of the chosen product
            //if the product exists => do not add
            if (!state.selectedItems.find(item => item.id === action.payload.id))
                state.selectedItems.push({ ...action.payload, quantity: 1 });

            return {
                ...state,
                ...sumProducts(state.selectedItems),
                checkout: false
            }

        case "REMOVE_ITEM":
            const newSelectedItems = state.selectedItems.filter(item => item.id !== action.payload.id);

            return {
                ...state,
                selectedItems: [...newSelectedItems],
                ...sumProducts(newSelectedItems)
            }

        case "INCREASE":
            const increaseIndex = state.selectedItems.findIndex(item => item.id === action.payload.id);

            state.selectedItems[increaseIndex].quantity++;

            return {
                ...state,
                ...sumProducts(state.selectedItems),
                checkout: false
            }

        case "DECREASE":
            const decreaseIndex = state.selectedItems.findIndex(item => item.id === action.payload.id);

            state.selectedItems[decreaseIndex].quantity--;

            return {
                ...state,
                ...sumProducts(state.selectedItems),
                checkout: false
            }

        case "CHECKOUT":
            return {
                selectedItems: [],
                itemsCounter: 0,
                total: 0,
                checkout: true
            }

        default:
            throw new Error("Invalid Action!");
    }
};

function CartProvider({ children }) {

    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <CartContext.Provider value={{ state, dispatch }} >
            {children}
        </CartContext.Provider>
    )
}

//custom hook
const useCart = () => {
    const { state, dispatch } = useContext(CartContext);
    return [state, dispatch];

}

export default CartProvider
export { useCart }