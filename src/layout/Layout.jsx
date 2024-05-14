import { PiShoppingCartSimpleBold } from "react-icons/pi"
import { useCart } from "../context/CartContext"
import { Link } from "react-router-dom";
import Styles from "./Layout.module.css"

function Layout({ children }) {
    //const [state] = useCart();
    return (
        <>
            <header className={Styles.header}>
                <Link to="/products">Store App</Link>
                <Link to="/checkout">
                    <div>
                        <PiShoppingCartSimpleBold />
                        {/* {!!state.itemsCounter && (<span>{state.itemsCounter}</span>)} */}
                    </div>
                </Link>

            </header>
            {children}
            <footer className={Styles.footer}>
                <span>Developed by Asra with ❤️</span>
            </footer>
        </>
    )
}

export default Layout