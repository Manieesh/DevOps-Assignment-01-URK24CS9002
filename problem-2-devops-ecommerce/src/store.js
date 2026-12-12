const products = [
  { id: 1, name: "Wireless Mouse", price: 599, stock: 12 },
  { id: 2, name: "Mechanical Keyboard", price: 2499, stock: 7 },
  { id: 3, name: "USB-C Hub", price: 1299, stock: 0 }
];

function listProducts() {
  return products.map((product) => ({ ...product }));
}

function findProduct(id) {
  const product = products.find((item) => item.id === Number(id));
  return product ? { ...product } : null;
}

function calculateCartTotal(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Cart must contain at least one item");
  }

  return items.reduce((total, item) => {
    const product = findProduct(item.productId);
    const quantity = Number(item.quantity);

    if (!product) throw new Error(`Product ${item.productId} does not exist`);
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new Error("Quantity must be a positive integer");
    }
    if (product.stock < quantity) {
      throw new Error(`${product.name} has insufficient stock`);
    }

    return total + product.price * quantity;
  }, 0);
}

module.exports = { listProducts, findProduct, calculateCartTotal };
