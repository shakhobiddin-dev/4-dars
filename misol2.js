class Vehicle {
    constructor(brand, model, pricePerDay) {
        this.brand = brand;
        this.model = model;
        this.pricePerDay = pricePerDay;
    }

    calculatePrice(days) {
        return `${days * this.pricePerDay}, oddiy narx (chegirmasiz)`;
    }

    rent(days) {
        let total = this.calculatePrice(days);
        return `${days} kunga $${total}`;
    }
}

class Car extends Vehicle {}

class Motorcycle extends Vehicle {
    calculatePrice(days) {
        return `${days * this.pricePerDay * 0.9}, 10% chegirma bilan`;
    }
}

class Truck extends Vehicle {
    calculatePrice(days) {
        return `${days * this.pricePerDay * 1.2}, 20% qo'shimcha to'lov bilan`;
    }
}

let car = new Car("Chevrolet", "Cobalt", 100);
let motorcycle = new Motorcycle("Honda", "CB500F", 100);
let truck = new Truck("MAN", "TGX", 100);

console.log(car.rent(5));
console.log(motorcycle.rent(5));
console.log(truck.rent(5));
