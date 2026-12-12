const test = require("node:test");
const assert = require("node:assert/strict");
const { listProducts, findProduct, calculateCartTotal } = require("../src/store");

test("lists the product catalogue", () => {
  assert.equal(listProducts().length, 3);
});

test("finds a product by ID", () => {
  assert.equal(findProduct(1).name, "Wireless Mouse");
  assert.equal(findProduct(999), null);
});

test("calculates a cart total", () => {
  assert.equal(calculateCartTotal([{ productId: 1, quantity: 2 }, { productId: 2, quantity: 1 }]), 3697);
});

test("rejects an empty cart", () => {
  assert.throws(() => calculateCartTotal([]), /at least one item/);
});

test("rejects a missing product", () => {
  assert.throws(() => calculateCartTotal([{ productId: 999, quantity: 1 }]), /does not exist/);
});

test("rejects invalid quantities", () => {
  assert.throws(() => calculateCartTotal([{ productId: 1, quantity: 0 }]), /positive integer/);
});

test("rejects quantities above available stock", () => {
  assert.throws(() => calculateCartTotal([{ productId: 3, quantity: 1 }]), /insufficient stock/);
});
