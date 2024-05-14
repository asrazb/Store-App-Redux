import React from 'react'
// import { useCart } from "../context/CartContext.jsx";
import BasketCard from '../components/BasketCard.jsx';
import BasketSidebar from '../components/BasketSidebar.jsx';

import Styles from "./CheckoutPage.module.css";

function CheckoutPage() {
  // const [state, dispatch] = useCart();

  // const clickHandler = (type, payload) => {
  //   dispatch({ type, payload });
  // }

  // if (!state.itemsCounter) {
  //   return (
  //     <div className={Styles.container} >
  //       <p>Empty</p>
  //     </div>
  //   )
  // }

  return (
    <div className={Styles.container} >
      {/* <BasketSidebar state={state} clickHandler={clickHandler} />
      <div className={Styles.products}>
        {state.selectedItems.map((product) => (
          <BasketCard key={product.id} data={product} clickHandler={clickHandler} />
        ))}
      </div> */}
    </div>
  )
}

export default CheckoutPage