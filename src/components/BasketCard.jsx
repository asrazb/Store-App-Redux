import React from 'react'
import { shortenText } from '../helpers/helper'
import { MdDeleteOutline } from 'react-icons/md'
import Styles from './BasketCard.module.css'

function BasketCard({ data, clickHandler }) {
    const { image, title, quantity } = data;

    return (
        <div className={Styles.card}>
            <img src={image} alt={title}></img>
            <p>{shortenText(title)}</p>
            <div className={Styles.actions}>
                {quantity === 1 && (
                    <button onClick={() => clickHandler("REMOVE_ITEM", data)}>
                        <MdDeleteOutline />
                    </button>
                )}

                {quantity > 1 && (
                    <button onClick={() => clickHandler("DECREASE", data)}>-</button>
                )}

                <span>{quantity}</span>
                <button onClick={() => clickHandler("INCREASE", data)}>+</button>

            </div>
        </div>
    )
}

export default BasketCard