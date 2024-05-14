import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { useProductDetails } from '../context/ProductContext';
import Loader from '../components/Loader';
import { SiOpenproject } from 'react-icons/si';
import { IoMdPricetag } from 'react-icons/io';
import { FaArrowLeft } from 'react-icons/fa';
import Styles from './DetailsPage.module.css';

function DetailsPage() {
  const { id } = useParams();

  //convert to int (+id)
  const productsDetails = useProductDetails(+id);

  if (!productsDetails) return <Loader />

  return (
    <div className={Styles.container}>
      <img src={productsDetails.image} alt={productsDetails.title}></img>
      <div className={Styles.information}>
        <h3 className={Styles.title}>{productsDetails.title}</h3>
        <p className={Styles.description}>{productsDetails.description}</p>
        <p className={Styles.category}>
          <SiOpenproject />
          {productsDetails.category}
        </p>
        <div>
        <span className={Styles.price}>
          <IoMdPricetag />
          {productsDetails.price} $
        </span>
        <Link to="/products">
          <FaArrowLeft />
          <span>Back to shop</span>
        </Link>
      </div>
      </div>
    </div>
  )
}

export default DetailsPage