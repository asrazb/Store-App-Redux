import { Navigate, Route, Routes } from "react-router-dom"
import ProductsPage from "./pages/ProductsPage"
import DetailsPage from "./pages/DetailsPage"
import CheckoutPage from "./pages/CheckoutPage"
import PageNotFound from "./pages/PageNotFound"
import ProductsProvider from "./context/ProductContext"
import CartProvider from "./context/CartContext"
import Layout from "./layout/Layout"

function App() {

  return (

    // having access to the context by wraping ProductsProvider around routes
    // <CartProvider>
    //   <ProductsProvider>
        <Layout>
          <Routes>
            {/*  path="/" = index */}
            <Route path="/" element={<Navigate to="/products" replace />} />
            <Route path="/products" element={<ProductsPage />} />
            {/* Dynamic Route */}
            <Route path="/products/:id" element={<DetailsPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            {/* /* = anything but the above routes */}
            <Route path="/*" element={<PageNotFound />} />
          </Routes>
        </Layout>
    //   </ProductsProvider>
    // </CartProvider>

  )
}

export default App