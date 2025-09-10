import { useState, createContext } from "react";
import { products as productsData } from "../assets/assets";

export const shopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = "$";

  const [products, setProducts] = useState(productsData);

  const value = {
    currency,
    products,
    setProducts,
  };

  return (
    <shopContext.Provider value={value}>{props.children}</shopContext.Provider>
  );
};

export default ShopContextProvider;
