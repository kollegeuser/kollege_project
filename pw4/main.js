// Базовий клас
class Entity {
    constructor(name) {
        this.name = name;
    }

    getName() {
        return this.name;
    }

    formatPrice(price) {
        return price.toFixed(2) + " грн";
    }
}

// Клас товару
class Product extends Entity {
    constructor(name, price, category) {
        super(name);
        this.price = price;
        this.category = category;
    }

    getInfo() {
        return `${this.getName()} - ${this.formatPrice(this.price)} (${this.category})`;
    }
}

// Клас замовлення
class Order extends Entity {
    constructor(name) {
        super(name);
        this.products = [];
        this.total = 0;
    }

    addProduct(product) {
        this.products.push(product);
        this.total += product.price;
    }

    getInfo() {
        let info = this.getName() + "\n";

        this.products.forEach(product => {
            info += product.getInfo() + "\n";
        });

        info += "Загальна сума: " + this.formatPrice(this.total);

        return info;
    }
}

// Клас покупця
class Customer extends Entity {
    constructor(name) {
        super(name);
        this.orders = [];
    }

    addOrder(order) {
        this.orders.push(order);
    }

    viewOrders() {
        let info = "Покупець: " + this.getName() + "\n\n";

        this.orders.forEach(order => {
            info += order.getInfo() + "\n\n";
        });

        return info;
    }
}

// Створення тестових товарів
const product1 = new Product("Миша", 450, "Периферія");
const product2 = new Product("Клавіатура", 1200, "Периферія");
const product3 = new Product("Навушники", 899.50, "Аудіо");

// Створення замовлень
const order1 = new Order("Замовлення №1");
const order2 = new Order("Замовлення №2");

// Додавання товарів
order1.addProduct(product1);
order1.addProduct(product2);
order2.addProduct(product3);

// Створення покупця
const customer = new Customer("Олена");

// Додавання замовлень
customer.addOrder(order1);
customer.addOrder(order2);

// Виведення результатів у консоль
console.log(customer.viewOrders());

// Виведення результатів на сторінку
document.getElementById("result").textContent = customer.viewOrders();