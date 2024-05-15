import React from "react";
import BasketCard from "../components/BasketCard.jsx";
import BasketSidebar from "../components/BasketSidebar.jsx";
import Styles from "./CheckoutPage.module.css";
import { useSelector } from "react-redux";

function CheckoutPage() {
  const state = useSelector((store) => store.cart);

  if (!state.itemsCounter) {
    return (
      <div className={Styles.container}>
        <p>Empty</p>
      </div>
    );
  }

  return (
    <div className={Styles.container}>
      <BasketSidebar state={state} />
      <div className={Styles.products}>
        {state.selectedItems.map((product) => (
          <BasketCard key={product.id} data={product} />
        ))}
      </div>
    </div>
  );
}

export default CheckoutPage;
