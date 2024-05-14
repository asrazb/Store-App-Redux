import React from 'react'
import { Link } from 'react-router-dom';
import { TbListDetails } from "react-icons/tb";
import { TbShoppingBagCheck } from "react-icons/tb";
import { productQuantity, shortenText } from '../helpers/helper';
import Styles from "./Card.module.css";
// import { useCart } from '../context/CartContext';
import { MdDeleteOutline } from 'react-icons/md';

function Card({ data }) {
    const { title, image, price, id } = data;

    //const [state, dispatch] = useCart();

    //const quantity = productQuantity(state, id);
    const quantity = 0;

    const ClickHandler = (type) => {

        //by dispatching(type of action, payload), reducer will be called
        // dispatch({ type, payload: data });
    }

    return (
        <div className={Styles.card}>
            <img src={image} alt={title} />
            <h3>{shortenText(title)}</h3>
            <p>{price} $</p>

            <div className={Styles.actions}>
                <Link to={`/products/${id}`}>
                    <TbListDetails />
                </Link>
                <div>

                    {quantity === 1 && (
                        <button onClick={() => ClickHandler("REMOVE_ITEM")}><MdDeleteOutline /></button>
                    )}

                    {quantity > 1 && (
                        <button onClick={() => ClickHandler("DECREASE")}>-</button>
                    )}

                    {!!quantity && <span>{quantity}</span>}

                    {quantity === 0 ? (
                        <button onClick={() => ClickHandler("ADD_ITEM")}><TbShoppingBagCheck /></button>
                    ) : (
                        <button onClick={() => ClickHandler("INCREASE")}>+</button>
                    )}

                </div>
            </div>

        </div>
    )
}

export default Card