//shorten text of products
const shortenText = (text) => {
  return text.split(" ").slice(0, 3).join(" ");
};

//filter products by input search
const searchProducts = (products, search) => {
  if (!search) return products;
  const searchProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search)
  );
  return searchProducts;
};

//filter products by category
const filteredProducts = (products, category) => {
  if (!category) return products;
  const filteredProducts = products.filter((p) => p.category === category);
  return filteredProducts;
};

//check if category and search should be added to our query param
const createQueryObject = (currentQuery, newQuery) => {
  if (newQuery.category === "all") {
    // object currentQuery = category,search => remove category
    //get category and then give me the rest
    const { category, ...rest } = currentQuery;
    return rest;
  }
  if (newQuery.search === "") {
    const { search, ...rest } = currentQuery;
    return rest;
  }

  //return both their values and if anything had changed in newQuery in comparison with currentQuery => return update and new value
  return { ...currentQuery, ...newQuery };
};

//if there are params when reloading the page => get the params and add them to quey => filter product by query
const getInitialQuery = (searchParams) => {
  const query = {};
  const category = searchParams.get("category");
  const search = searchParams.get("search");

  if (category) query.category = category;
  if (search) query.search = search;

  return query;
};

//calculate total price and number of products that user wants to buy
const sumProducts = (products) => {
  //number of products
  //counter = accumelator
  //product = currntItem
  //initial value of acc = 0
  const itemsCounter = products.reduce(
    (counter, product) => counter + product.quantity,
    0
  );

  //total price of products
  const total = products
    .reduce((counter, product) => counter + product.price, 0)
    .toFixed(2);

  return { itemsCounter, total };
};

const sumPrice = (products) => {
  return products
    .reduce((total, product) => total + product.price * product.quantity, 0)
    .toFixed(2);
};

const sumQuantity = (products) => {
  return products.reduce((counter, product) => counter + product.quantity, 0);
};

//quantity of the product we want
const productQuantity = (state, id) => {
  const index = state.selectedItems.findIndex((item) => item.id === id);

  if (index === -1) return 0;
  return state.selectedItems[index].quantity;
};

export {
  shortenText,
  searchProducts,
  filteredProducts,
  createQueryObject,
  getInitialQuery,
  sumPrice,
  sumQuantity,
  sumProducts,
  productQuantity,
};
