class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    getInfo() {
        return `${this.name}, ${this.age}`;
    }
}

class Student extends Person {
    subjects = [];
    constructor(name, age, studentId) {
        super(name, age);
        this.studentId = studentId;
    }
    addSubject(subject) {
        this.subjects.push(subject);
    }
    getInfo() {
        return `${super.getInfo()}, ${this.studentId}, ${this.subjects}`;
    }
}
class Teacher extends Person {
    subjects = [];

    constructor(name, age, salary) {
        super(name, age);
        this.salary = salary;
    }
    addSubject(subject) {
        this.subjects.push(subject);
    }
    getInfo() {
        return `${super.getInfo()}, ${this.salary}, ${this.subjects}`;
    }
}

class Course {
    teacher = null;
    students = [];
    constructor(name) {
        this.name = name;
    }

    setTeacher(teacher) {
        this.teacher = teacher;
    }
    addStudent(student) {
        if (this.students.includes(student)) return;
        this.students.push(student);
    }

    removeStudent(studentId) {
        this.students = this.students.filter((el) => el.studentId !== studentId);
    }

    getStudents() {
        return this.students;
    }

    getCourseInfo() {
        return `${this.name}, ${this.teacher == null ? "Tayinlanmagan" : this.teacher.name}, ${this.students.length}`;
    }
}

let teacher = new Teacher("Jasur", 38, 6000);
teacher.addSubject("JS");
console.log(teacher.getInfo());

let subject1 = new Student("Ali", 20, "subject1");
let subject2 = new Student("Malika", 19, "subject2");
subject1.addSubject("JS");
console.log(subject1.getInfo());

let course = new Course("Node.js");
course.setTeacher(teacher);
course.addStudent(subject1);
course.addStudent(subject2);
course.addStudent(subject1);
console.log(course.getCourseInfo());

course.removeStudent("subject1");
console.log(course.getCourseInfo());
