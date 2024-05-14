import { useEffect, useState } from "react";
// import { useProducts } from "../context/ProductContext"
import Styles from "./ProductsPage.module.css";
import Card from "../components/Card";
import Loader from "../components/Loader";
import {
  filteredProducts,
  getInitialQuery,
  searchProducts,
} from "../helpers/helper";
import { useSearchParams } from "react-router-dom";
import SearchBox from "../components/SearchBox";
import Sidebar from "../components/Sidebar";
import { fetchProducts } from "../features/product/productSlice";
import { useSelector, useDispatch } from "react-redux";

function ProductsPage() {
  // Complete data
  // const products = useProducts();
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.product);
  //const products = [];
  // data that we change
  const [displayed, setDisplayed] = useState([]);

  const [search, setSearch] = useState("");
  const [query, setQuery] = useState({});

  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  useEffect(() => {
    setDisplayed(products);
    setQuery(getInitialQuery(searchParams));
  }, [products]);

  useEffect(() => {
    setSearchParams(query);
    // To have the search query value in input search
    setSearch(query.search || "");

    let finalProducts = searchProducts(products, query.search);
    finalProducts = filteredProducts(finalProducts, query.category);

    setDisplayed(finalProducts);
  }, [query]);

  return (
    <>
      <SearchBox search={search} setSearch={setSearch} setQuery={setQuery} />
      <div className={Styles.container}>
        {/* Products */}
        <div className={Styles.products}>
          {loading && <Loader />}
          {displayed.map((product) => (
            <Card key={product.id} data={product} />
          ))}
        </div>

        <Sidebar query={query} setQuery={setQuery} />
      </div>
    </>
  );
}

export default ProductsPage;
