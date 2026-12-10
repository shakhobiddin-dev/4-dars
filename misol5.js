class User {
    constructor() {
        this.users = [{ id: 1, name: "Ali", email: "ali@gmail.com", role: "admin" }];
        this.tasks = [];
    }
}

const user = new User();

// ---------------------------------------------------------------------------------------------------------

class Admin extends User {
    constructor(users, tasks) {
        super(users, tasks);
    }

    addEmployee(id, name, email) {
        let newEmployee = {
            id,
            name,
            email,
            role: "employee",
        };
        this.users.push(newEmployee);
        user.users = this.users;
        console.log(`New employee, ${newEmployee.name} has joined.`);
    }

    removeEmployee(id) {
        let oldUser = this.users.find((user) => user.id == id);
        this.users = this.users.filter((user) => user.id != id);
        console.log(`Employee, ${oldUser.name} has been removed`);
    }

    createTask(id, title, description, customer, assignedEmployee) {
        let newTask = {
            id,
            title,
            description,
            customer,
            assignedEmployee,
            status: "pending",
        };

        this.tasks.push(newTask);
        user.tasks = this.tasks;
        console.log("New task has been created");
    }
}

const admin = new Admin();

admin.addEmployee(2, "Shokir", "shokir@gmail.com");
admin.addEmployee(3, "Javohir", "javohir@gmail.com");
admin.addEmployee(4, "Tohir", "tohir@gmail.com");
admin.addEmployee(5, "Nodir", "nodir@gmail.com");
admin.addEmployee(6, "Zokir", "zokir@gmail.com");

admin.createTask(1, "1-vazifa", "HR suhbat o'tkazish", 1, 2);
admin.createTask(2, "2-vazifa", "Kompaniyani tanishtirish", 2, 3);
admin.createTask(3, "3-vazifa", "Fedback olish", 3, 4);
admin.createTask(4, "4-vazifa", "Online Meeting qilish", 4, 2);
admin.createTask(5, "5-vazifa", "Majlis qilsih", 5, 3);
admin.createTask(6, "6-vazifa", "Nimadur qil", 5, 2);
admin.createTask(7, "7-vazifa", "Hisobot tayyorlash", 6, 1);
admin.createTask(8, "8-vazifa", "Mijoz bilan bog'lanish", 7, 2);
admin.createTask(9, "9-vazifa", "Hujjatlarni tekshirish", 8, 3);
admin.createTask(10, "10-vazifa", "Taqdimot o'tkazish", 9, 4);
admin.createTask(11, "11-vazifa", "Reja tuzish", 10, 5);
admin.createTask(12, "12-vazifa", "Ma'lumot yangilash", 11, 1);
admin.createTask(13, "13-vazifa", "Taklif yuborish", 12, 2);
admin.createTask(14, "14-vazifa", "So'rovnoma o'tkazish", 13, 3);
admin.createTask(15, "15-vazifa", "Natijalarni tahlil qilish", 14, 4);
admin.createTask(16, "16-vazifa", "Uchrashuv belgilash", 15, 5);
admin.createTask(17, "17-vazifa", "Shartnoma tayyorlash", 16, 1);
admin.createTask(18, "18-vazifa", "Savollarga javob berish", 17, 2);
admin.createTask(19, "19-vazifa", "Yangi g'oya muhokamasi", 18, 3);
admin.createTask(20, "20-vazifa", "Jarayonni nazorat qilish", 19, 4);
admin.createTask(21, "21-vazifa", "Haftalik yakun", 20, 5);
admin.createTask(22, "22-vazifa", "HR suhbat o'tkazish", 1, 1);
admin.createTask(23, "23-vazifa", "Kompaniyani tanishtirish", 2, 2);
admin.createTask(24, "24-vazifa", "Fedback olish", 3, 3);
admin.createTask(25, "25-vazifa", "Online Meeting qilish", 4, 4);
admin.createTask(26, "26-vazifa", "Majlis qilish", 5, 5);
admin.createTask(27, "27-vazifa", "Hisobot tayyorlash", 6, 1);
admin.createTask(28, "28-vazifa", "Mijoz bilan bog'lanish", 7, 2);
admin.createTask(29, "29-vazifa", "Hujjatlarni tekshirish", 8, 3);
admin.createTask(30, "30-vazifa", "Taqdimot o'tkazish", 9, 4);
admin.createTask(31, "31-vazifa", "Reja tuzish", 10, 5);
admin.createTask(32, "32-vazifa", "Ma'lumot yangilash", 11, 1);
admin.createTask(33, "33-vazifa", "Taklif yuborish", 12, 2);
admin.createTask(34, "34-vazifa", "So'rovnoma o'tkazish", 13, 3);
admin.createTask(35, "35-vazifa", "Natijalarni tahlil qilish", 14, 4);

admin.removeEmployee(5);

// ---------------------------------------------------------------------------------------------------------

class Employee extends User {
    constructor() {
        super();
    }
    getEmployeeTasks(id) {
        let myTasks = user.tasks.filter((task) => task.assignedEmployee == id);
        console.log(myTasks);
    }

    changeTaskStatus(id, taskId, newStatus) {
        try {
            let userID = user.tasks.filter((task) => task.assignedEmployee == id);
            let task = userID.find((task) => task.id == taskId);
            task.status = newStatus;
        } catch (error) {
            console.log(`Sizda bu ${taskId} ID dagi task yo'q`);
        }
    }
}
const employee = new Employee();
employee.changeTaskStatus(2, 1, "inProgress");
employee.changeTaskStatus(3, 2, "inProgress");
employee.changeTaskStatus(4, 3, "inProgress");
employee.changeTaskStatus(2, 4, "inProgress");
employee.changeTaskStatus(3, 5, "inProgress");
employee.changeTaskStatus(2, 6, "inProgress");
employee.changeTaskStatus(1, 7, "inProgress");
employee.changeTaskStatus(2, 8, "inProgress");
employee.changeTaskStatus(3, 9, "inProgress");
employee.changeTaskStatus(4, 10, "inProgress");
employee.changeTaskStatus(5, 11, "inProgress");
employee.changeTaskStatus(1, 12, "inProgress");
employee.changeTaskStatus(2, 13, "inProgress");
employee.changeTaskStatus(3, 14, "inProgress");
employee.changeTaskStatus(4, 15, "inProgress");
employee.changeTaskStatus(5, 16, "inProgress");
employee.changeTaskStatus(1, 17, "inProgress");
employee.changeTaskStatus(2, 18, "inProgress");
employee.changeTaskStatus(3, 19, "inProgress");
employee.changeTaskStatus(4, 20, "inProgress");
employee.changeTaskStatus(5, 21, "inProgress");
employee.changeTaskStatus(1, 22, "inProgress");
employee.changeTaskStatus(2, 23, "inProgress");
employee.changeTaskStatus(3, 24, "inProgress");
employee.changeTaskStatus(4, 25, "inProgress");
employee.changeTaskStatus(2, 1, "completed");
employee.changeTaskStatus(3, 2, "completed");
employee.changeTaskStatus(4, 3, "completed");
employee.changeTaskStatus(2, 4, "completed");
employee.changeTaskStatus(3, 5, "completed");
employee.changeTaskStatus(2, 6, "completed");
employee.changeTaskStatus(1, 7, "completed");
employee.changeTaskStatus(2, 8, "completed");
employee.changeTaskStatus(3, 9, "completed");
employee.changeTaskStatus(4, 10, "completed");

// ---------------------------------------------------------------------------------------------------------

class Customer {
    constructor() {
        this.customers = [];
    }

    addCustomer(id, name, phone, email) {
        let newCustomer = {
            id,
            name,
            phone,
            email,
        };

        this.customers.push(newCustomer);
    }
}

const customer = new Customer();
customer.addCustomer(1, "Hasan", "+998991234", "hasan@gmail.com");
customer.addCustomer(2, "Husan", "+998991234", "husan@gmail.com");
customer.addCustomer(3, "Bobur", "+998991234", "bobur@gmail.com");
customer.addCustomer(4, "A'zam", "+998991234", "azam@gmail.com");
customer.addCustomer(5, "Baxtiyor", "+998991234", "baxtiyor@gmail.com");
customer.addCustomer(6, "Jasur", "+998991234", "jasur@gmail.com");
customer.addCustomer(7, "Sardor", "+998991234", "sardor@gmail.com");
customer.addCustomer(8, "Bekzod", "+998991234", "bekzod@gmail.com");
customer.addCustomer(9, "Doston", "+998991234", "doston@gmail.com");
customer.addCustomer(10, "Elyor", "+998991234", "elyor@gmail.com");
customer.addCustomer(11, "Farrux", "+998991234", "farrux@gmail.com");
customer.addCustomer(12, "Islom", "+998991234", "islom@gmail.com");
customer.addCustomer(13, "Jahongir", "+998991234", "jahongir@gmail.com");
customer.addCustomer(14, "Kamron", "+998991234", "kamron@gmail.com");
customer.addCustomer(15, "Laziz", "+998991234", "laziz@gmail.com");
customer.addCustomer(16, "Madina", "+998991234", "madina@gmail.com");
customer.addCustomer(17, "Nilufar", "+998991234", "nilufar@gmail.com");
customer.addCustomer(18, "Otabek", "+998991234", "otabek@gmail.com");
customer.addCustomer(19, "Oybek", "+998991234", "oybek@gmail.com");
customer.addCustomer(20, "Rustam", "+998991234", "rustam@gmail.com");

// ---------------------------------------------------------------------------------------------------------
class CRM {
    getStatistics() {
        let totalEmployees = user.users.length;
        let totalCustomers = customer.customers.length;
        let totalTasks = user.tasks.length;
        let pendingTasks = user.tasks.filter((pending) => pending.status == "pending").length;
        let inProgressTasks = user.tasks.filter((inProgressTasks) => inProgressTasks.status == "inProgress").length;
        let completedTasks = user.tasks.filter((completedTasks) => completedTasks.status == "completed").length;

        return {
            totalEmployees: totalEmployees,
            totalCustomers: totalCustomers,
            totalTasks: totalTasks,
            pendingTasks: pendingTasks,
            inProgressTasks: inProgressTasks,
            completedTasks: completedTasks,
        };
    }
}

const crm = new CRM();
console.log(crm.getStatistics());
