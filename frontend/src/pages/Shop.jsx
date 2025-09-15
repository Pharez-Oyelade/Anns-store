import { shopContext } from "@/context/ShopContext";
import React, { useContext, useState, useEffect } from "react";
import { CiGrid41 } from "react-icons/ci";
import { CiBoxList } from "react-icons/ci";
import { RxCaretDown } from "react-icons/rx";
import { BsFilter } from "react-icons/bs";
import { Link } from "react-router-dom";

const Shop = () => {
  const { products } = useContext(shopContext);

  const [grid, setGrid] = useState(true);
  const [inStock, setInStock] = useState(false);
  const [outOfStock, setOutOfStock] = useState(false);
  const [category, setCategory] = useState([]);
  const [sortType, setSortType] = useState("default");

  const [openFilters, setOpenFilters] = useState(false);

  const categoryFilter = (e) => {
    const value = e.target.value;
    if (e.target.checked) {
      setCategory((prev) => [...prev, value]);
    } else {
      setCategory((prev) => prev.filter((item) => item !== value));
    }
  };

  const HandleFilters = () => {
    if (inStock && !outOfStock) {
      return products.filter((product) => product.inStock);
    }
    if (!inStock && outOfStock) {
      return products.filter((product) => !product.inStock);
    }
    if (category.length > 0) {
      return products.filter((product) => category.includes(product.category));
    }

    switch (sortType) {
      case "Featured":
        return products.filter((product) => product.featured);
      case "Best Selling":
        return products.filter((product) => product.bestSelling);
      case "Alphabetical A-Z":
        return products.sort((a, b) => a.name.localeCompare(b.name));
      case "Alphabetical Z-A":
        return products.sort((a, b) => b.name.localeCompare(a.name));
      case "Price Low to High":
        return products.sort((a, b) => a.price - b.price);
      case "Price High to Low":
        return products.sort((a, b) => b.price - a.price);
      case "Date Old to New":
        return products.reverse();
      case "Date New to Old":
        return products;
      default:
        return products;
    }
  };

  // useEffect(() => {}, [inStock, outOfStock, category]);

  const displayedProducts = HandleFilters();

  return (
    <div className="mx-0 lg:mx-10">
      <h1 className="text-center text-4xl font-bold mt-10 mb-5">Shop</h1>

      <div className="flex md:justify-end items-center gap-5 mr-2 md:mr-10 mb-5">
        <div className="flex items-center gap-2">
          <p className="font-bold hidden md:block">Sort by:</p>
          <select
            name=""
            id=""
            className="outline-none border-none cursor-pointer p-2"
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="Featured">Featured</option>
            <option value="Best Selling">Best Selling</option>
            <option value="Alphabetical A-Z" selected>
              Alphabetically, A-Z
            </option>
            <option value="Alphabetical Z-A">Alphabetically, Z-A</option>
            <option value="Price Low to High">Price, low to high</option>
            <option value="Price High to Low">Price, high to low</option>
            <option value="Date Old to New">Date, old to new</option>
            <option value="Date New to Old">Date, new to old</option>
          </select>
        </div>

        <p className="">{products.length} Products</p>

        <div className="flex items-center">
          <CiGrid41
            onClick={() => setGrid(true)}
            size={25}
            className="cursor-pointer mx-2"
          />
          <CiBoxList
            onClick={() => setGrid(false)}
            size={25}
            className="cursor-pointer mx-2"
          />
        </div>
      </div>

      <div className="md:grid md:grid-cols-[1fr_3fr] gap-10 md:px-5 lg:px-10 mb-20">
        <div className="">
          <h2 className="text-2xl font-bold mb-5 flex items-center">
            Filters{" "}
            <span>
              <BsFilter
                onClick={() => setOpenFilters(!openFilters)}
                className="ml-2 cursor-pointer md:hidden"
              />
            </span>
          </h2>
          <hr />
          <div
            className={`${
              openFilters ? "block" : "hidden"
            } overflow-hidden md:block`}
          >
            <div
              className={`${
                openFilters
                  ? "translate-y-0"
                  : "-translate-y-[1000px] md:translate-y-0"
              } transform duration-500 ease-in-out`}
            >
              <div className="my-5">
                <h3 className="text-lg font-semibold">Availability</h3>
                <div className="flex items-center my-2">
                  <input
                    onChange={(e) =>
                      !outOfStock
                        ? setInStock(e.target.checked)
                        : (setOutOfStock(false), setInStock(e.target.checked))
                    }
                    checked={inStock}
                    type="checkbox"
                    name="in-stock"
                    id="in-stock"
                    className="w-6 h-6"
                  />
                  <label
                    htmlFor="in-stock"
                    className="ml-2 text-lg cursor-pointer"
                  >
                    In Stock (
                    {products.filter((product) => product.inStock).length})
                  </label>
                </div>
                <div>
                  <input
                    onChange={(e) =>
                      !inStock
                        ? setOutOfStock(e.target.checked)
                        : (setInStock(false), setOutOfStock(e.target.checked))
                    }
                    checked={outOfStock}
                    type="checkbox"
                    name="out-of-stock"
                    id="out-of-stock"
                    className="w-6 h-6"
                  />
                  <label
                    htmlFor="out-of-stock"
                    className="ml-2 text-lg cursor-pointer"
                  >
                    Out of Stock (
                    {products.filter((product) => !product.inStock).length})
                  </label>
                </div>
              </div>
              <hr />

              <div className="my-5">
                <h3 className="text-lg font-semibold pb-5">Price</h3>
                <p>The highest price is $1,999</p>
                <div className="flex items-center gap-5 my-5">
                  $
                  <input
                    type="number"
                    placeholder="From"
                    className="border-2 px-2 py-3 w-[50%]"
                  />
                  <input
                    type="number"
                    placeholder="To"
                    className="border-2 px-2 py-3 w-[50%]"
                  />
                </div>
              </div>

              <hr />

              <div>
                <h3 className="text-lg font-semibold my-5">Product Type</h3>
                <div className="flex items-center my-2">
                  <input
                    type="checkbox"
                    className="w-6 h-6"
                    value={"Earrings"}
                    onChange={categoryFilter}
                    checked={category.includes("Earrings")}
                  />
                  <label className="ml-2 text-lg cursor-pointer">
                    Earrings (
                    {
                      products.filter((product) =>
                        product.category.includes("Earrings")
                      ).length
                    }
                    )
                  </label>
                </div>
                <div className="flex items-center my-2">
                  <input
                    type="checkbox"
                    className="w-6 h-6"
                    value={"Diamond"}
                    onChange={categoryFilter}
                  />
                  <label className="ml-2 text-lg cursor-pointer">
                    Diamond (
                    {
                      products.filter((product) =>
                        product.category.includes("Diamond")
                      ).length
                    }
                    )
                  </label>
                </div>
                <div className="flex items-center my-2">
                  <input type="checkbox" className="w-6 h-6" />
                  <label className="ml-2 text-lg cursor-pointer">
                    Gold (
                    {
                      products.filter((product) =>
                        product.category.includes("Gold")
                      ).length
                    }
                    )
                  </label>
                </div>
                <div className="flex items-center my-2">
                  <input
                    type="checkbox"
                    className="w-6 h-6"
                    value={"Necklaces"}
                    onChange={categoryFilter}
                    checked={category.includes("Necklaces")}
                  />
                  <label className="ml-2 text-lg cursor-pointer">
                    Necklace (
                    {
                      products.filter((product) =>
                        product.category.includes("Necklaces")
                      ).length
                    }
                    )
                  </label>
                </div>
                <div className="flex items-center my-2">
                  <input type="checkbox" className="w-6 h-6" />
                  <label className="ml-2 text-lg cursor-pointer">
                    Pendant (
                    {
                      products.filter((product) =>
                        product.category.includes("Pendants")
                      ).length
                    }
                    )
                  </label>
                </div>
                <div className="flex items-center my-2">
                  <input
                    type="checkbox"
                    className="w-6 h-6"
                    value={"Rings"}
                    onChange={categoryFilter}
                    checked={category.includes("Rings")}
                  />
                  <label className="ml-2 text-lg cursor-pointer">
                    Ring (
                    {
                      products.filter((product) => product.category === "Rings")
                        .length
                    }
                    )
                  </label>
                </div>
              </div>

              <hr />

              <div className="my-5">
                <h3 className="text-lg font-semibold">Brands</h3>
              </div>
            </div>
          </div>
        </div>

        {/* ................. Products ................. */}
        <div
          className={`${
            grid ? "grid grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3" : "block"
          }`}
        >
          {displayedProducts.map((product) => (
            <div key={product.id}>
              <Link to={`/product/${product.id}`}>
                <div
                  className={`${
                    grid
                      ? "relative mb-10 cursor-pointer group"
                      : "grid grid-cols-2 gap-5 md:gap-0 items-center mb-10"
                  } mb-10 cursor-pointer group`}
                >
                  <img src={product.image[0]} alt="" />
                  <div
                    className={`${
                      grid
                        ? "absolute bottom-0 left-0 bg-white w-full flex flex-col justify-center items-center gap-1 py-0 overflow-hidden translate-y-20 group-hover:translate-y-0 transition-all duration-800 ease-in-out"
                        : ""
                    }`}
                  >
                    <p className="hidden lg:block">{product.brand}</p>
                    <h3
                      className={`${
                        grid ? "text-md md:text-lg" : "text-3xl"
                      } font-semi-bold my-0`}
                    >
                      {product.name}
                    </h3>
                    <div className="hidden md:block">
                      {!grid && <p>{product.description}</p>}
                    </div>

                    {product.onSale ? (
                      <div className="flex items-center gap-2">
                        <p className="line-through text-gray-500">
                          ${product.price}
                        </p>
                        <p className="font-bold">${product.salePrice}</p>
                      </div>
                    ) : (
                      <p className="font-bold">${product.price}</p>
                    )}

                    {product.inStock ? (
                      <button
                        className={`${
                          grid
                            ? "translate-y-20 group-hover:translate-y-0 transition-all duration-800 ease-in-out "
                            : ""
                        } bg-[#381460] text-white px-5 py-2 rounded-full font-semibold shadow hover:bg-[#ff4500] my-5`}
                      >
                        ADD TO CART
                      </button>
                    ) : (
                      <button
                        className={`${
                          grid
                            ? "translate-y-20 group-hover:translate-y-0 transition-all duration-800 ease-in-out opacity-50"
                            : ""
                        } bg-[#381460] text-white px-5 py-2 rounded-full font-semibold shadow hover:bg-[#ff4500] my-5`}
                      >
                        OUT OF STOCK
                      </button>
                    )}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
