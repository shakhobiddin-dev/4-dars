class Product {
    constructor(id, name, price, stock) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.stock = stock;
    }
}

const olma = new Product(1, "Olma", 12000, 10);
const banan = new Product(2, "Banan", 24000, 5);
const anor = new Product(3, "Anor", 18000, 8);
const uzum = new Product(4, "Uzum", 15000, 12);
const shaftoli = new Product(5, "Shaftoli", 20000, 3);

class Cart {
    savat = new Map();
    removeProduct(product) {
        this.savat.delete(product);
    }

    addProduct(product, quantity) {
        this.savat.set(product, this.savat.get(product) ? this.savat.get(product) + quantity : quantity);
    }

    sum() {}
}
class User {
    constructor(name) {
        this.name = name;
        this.cart = new Cart();
    }

    addToCart(product, quantity = 1) {
        this.cart.addProduct(product, quantity);
    }
}
class Order {}

let cart = new Cart();
let user = new User();

cart.addProduct(olma, 20);
cart.addProduct(uzum, 10);
cart.addProduct(shaftoli, 10);

console.log(cart.savat);
