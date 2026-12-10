class BankAccount {
    #balance = null;
    #transactions = [];
    date = new Date();

    constructor(owner) {
        this.owner = owner;
    }

    // ------------------------------------------------------------------------------------------------

    deposit(amount) {
        this.#balance = this.#balance + amount;
        this.#transactions.push(`deposit | ${this.date.toLocaleString()} | ${amount}`);
        return `${amount} muvaffaqiyatli ötkazildi`;
    }

    // ------------------------------------------------------------------------------------------------

    withdraw(amount) {
        if (amount > this.#balance) {
            return "Mablağ yetarli emas";
        } else if (amount <= 0) {
            return "Error";
        } else {
            this.#balance = this.#balance - amount;
            this.#transactions.push(`withdraw | ${this.date.toLocaleString()} | ${amount}`);
            return `${amount} muvaffaqiyatli yeçildi`;
        }
    }

    // ------------------------------------------------------------------------------------------------

    getBalance() {
        return `Joriy balans: ${this.#balance}`;
    }

    // ------------------------------------------------------------------------------------------------

    getTransactions() {
        return this.#transactions;
    }
}

let bankAccount = new BankAccount("Jahongir");

console.log(bankAccount.deposit(30000));
console.log(bankAccount.deposit(10000));
console.log(bankAccount.withdraw(20000));
console.log(bankAccount.withdraw(50000));
console.log(bankAccount.withdraw(0));
console.log(bankAccount.withdraw(-10000));
console.log(bankAccount.getBalance());
console.log(bankAccount.getTransactions());
