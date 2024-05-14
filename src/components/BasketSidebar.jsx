import React from 'react'
import { BsPatchCheck } from 'react-icons/bs'
import { FaHashtag } from 'react-icons/fa'
import { TbChecklist } from 'react-icons/tb'

import Styles from "./BasketSidebar.module.css"

function BasketSidebar({ state, clickHandler }) {
    return (
        <div className={Styles.sidebar}>
            <div>
                <TbChecklist />
                <p>Total: </p>
                <span>{state.total} $</span>
            </div>
            <div>
                <FaHashtag />
                <p>quantity: </p>
                <span>{state.itemsCounter}</span>
            </div>
            <div>
                <BsPatchCheck />
                <p>Status: </p>
                <span>{!state.checkout && "Pending..."}</span>
            </div>
            <button onClick={() => clickHandler("CHECKOUT")}>Checkout</button>
        </div>
    )
}

export default BasketSidebar