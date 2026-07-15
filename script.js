// Task 1: Create a Student Object
let student = {
  name: "Sanchit",
  age: 27,
  phoneNumber: 9089809090,
  course: "JavaScript",
  isPlaced: false,
};
console.log(student);
console.log("\n");



// Task 2: Access Object Properties
console.log(student.name);
console.log(student.age);
console.log(student["course"]);
console.log(student["phoneNumber"]);
console.log("\n");



// Task 3: Update Object Properties
console.log("Before:", student);
student.age = 30;
student.course = "MERN";
student.isPlaced = true;

console.log("After:", student);
console.log("\n");



// Task 4: Add New Properties
student.rollNumber = 101;
student.city = "Jammu";
student.email = "miet@gmail.com"
console.log(student)
console.log("\n");



// Task 5: Delete a Property
delete student.phoneNumber;
console.log(student);
console.log("\n");



///Task 6: Nested Object
let employee = {
    name : "Rahul",
    age : 30,
    department : "Development",

    address : {
        city : "Hyderabad",
        state : "Telangana",
        pincode : 500032,
    },
};
console.log(employee.name);
console.log(employee.address);
console.log(employee.address.city);
console.log(employee.address.pincode);
console.log("\n");



//Task 7: Duplicate Object Keys
let person = {
    name : "Rahul",
    city : "Hyderabad",
    pincode : 500032,
    city : "Jammu",
};
console.log(person);
// Output:
// The city stored is "Jammu"
// because JavaScript keeps the last value
// for duplicate keys.
console.log("\n");



//Task 8: Basic Array Operations

let scores = [100, 50, 40];

console.log("Original Array");
console.log(scores);

scores.push(400);
console.log("After push()");
console.log(scores);

scores.unshift(500);
console.log("After unshift()");
console.log(scores);

scores.pop();
console.log("After pop()");
console.log(scores);

scores.shift();
console.log("After shift()");
console.log(scores);
console.log("\n");



//Task 9: City Array
let cities = ["Jammu", "Delhi", "Mumbai", "Pune", "Hyderabad"];

console.log(cities[0]);
console.log(cities[cities.length - 1]);

cities.push("Chandigarh");
cities.unshift("Bangalore");

cities.pop();
cities.shift();
console.log(cities);
console.log("\n");



//Task 10: Array of Student Objects
let students = [
    {name : "Rahul", age : 25, course : "JavaScript"},
    {name : "Raghu", age : 30, course : "Python"},
    {name : "Ravi", age : 45, course : "Java"},
    {name : "Asha", age : 22, course : "React"},
    {name : "Neha", age : 20, course : "C++"},
];
console.log(students[0]);
console.log(students[0].name);
console.log(students[1].age);
console.log(students[students.length - 1].course);
console.log("\n");



//Task 11: Print Students Using forEach()
students.forEach(function(student){
    console.log(student);
});
console.log("\n");
students.forEach(function(student){
    console.log(student.name);
});
console.log("\n");



//Task 12: Print Student Details
students.forEach(function(student){
    console.log(`${student.name} is ${student.age} years old and learning ${student.course}`);
});
console.log("\n");



//Task 13: Filter Even Numbers
let numbers = [10, 33, 4, 6, 7, 12, 19, 20];

function isEven(number){
    return number % 2 === 0;
}
let evenNumbers = numbers.filter(isEven);
console.log(evenNumbers);
console.log("\n");



//Task 14: Filter Numbers Greater Than 100
let points = [15, 100, 43, 54, 634, 2365, 463, 2412, 676];

function greaterThanHundred(point){
    return point > 100;
}
let greaterNumbers = points.filter(greaterThanHundred);
console.log(greaterNumbers);
console.log("\n");



//Task 15: Filter Students by Age
let studentAge = [
    {name : "Rahul", age : 25},
    {name : "Raghu", age : 30},
    {name : "Ravi", age : 45},
    {name : "Sai", age : 18},
    {name : "Asha", age : 27},
];
function checkAge(student){
    return student.age > 25;
}
let filteredStudents = studentAge.filter(checkAge);

filteredStudents.forEach(function(student){
    console.log(student.name);
});
console.log("\n");



//ask 16: Filter Products by Category
let products = [
    {name : "Laptop", category : "Electronics"},
    {name : "US POLO", category : "Clothing"},
    {name : "Mobile", category : "Electronics"},
    {name : "Gold", category : "Jewellery"},
    {name : "Earphones", category : "Electronics"},
];
function electronicsProduct(product){
    return product.category === "Electronics";
}
let electronics = products.filter(electronicsProduct);
console.log(electronics);
electronics.forEach(function(product){
    console.log(product.name);
});
console.log("\n");



//Task 17: Filter Products by Price
let productsPrice = [
    {name : "Laptop", price : 60000},
    {name : "Mouse", price : 800},
    {name : "Keyboard", price : 1500},
    {name : "Monitor", price : 12000},
    {name : "Earphones", price : 2000},
];
function lowPrice(product){
    return product.price < 5000;
}
let affordableProducts = productsPrice.filter(lowPrice);

affordableProducts.forEach(function(product){
    console.log(`${product.name} : ₹${product.price}`);
});
console.log("\n");



//Main Challenge: College Student Records
let collegeStudents = [
    {
        rollNumber : 101,
        name : "Asha",
        age : 20,
        course : "JavaScript",
        marks : 85,
        isPlaced : true,
        address : {
            city : "Hyderabad",
            pincode : 500032,
        },
    },
    {
        rollNumber : 102,
        name : "Rahul",
        age : 22,
        course : "Python",
        marks : 72,
        isPlaced : false,
        address : {
            city : "Jammu",
            pincode : 180001,
        },
    },
    {
        rollNumber : 103,
        name : "Ravi",
        age : 21,
        course : "JavaScript",
        marks : 91,
        isPlaced : true,
        address : {
            city : "Hyderabad",
            pincode : 500045,
        },
    },
    {
        rollNumber : 104,
        name : "Neha",
        age : 19,
        course : "Java",
        marks : 38,
        isPlaced : false,
        address : {
            city : "Delhi",
            pincode : 110001,
        },
    },
    {
        rollNumber : 105,
        name : "Sai",
        age : 23,
        course : "JavaScript",
        marks : 65,
        isPlaced : true,
        address : {
            city : "Hyderabad",
            pincode : 500060,
        },
    },
    {
        rollNumber : 106,
        name : "Priya",
        age : 20,
        course : "React",
        marks : 48,
        isPlaced : false,
        address : {
            city : "Mumbai",
            pincode : 400001,
        },
    },
];



//Print complete student objects
collegeStudents.forEach(function(student){
    console.log(student);
});
console.log("\n");



//Print student's name and course
collegeStudents.forEach(function(student){
    console.log(`${student.name} - ${student.course}`);
});
console.log("\n");



//Students with marks >= 40
function passMarks(student){
    return student.marks >= 40;
}
let passedStudents = collegeStudents.filter(passMarks);
passedStudents.forEach(function(student){
    console.log(student.name);
});
console.log("\n");



//Students with marks > 75
function highMarks(student){
    return student.marks > 75;
}
let topperStudents = collegeStudents.filter(highMarks);
topperStudents.forEach(function(student){
    console.log(student.name);
});
console.log("\n");



//Students learning JavaScript
function javaScriptStudents(student){
    return student.course === "JavaScript";
}
let jsStudents = collegeStudents.filter(javaScriptStudents);
jsStudents.forEach(function(student){
    console.log(student.name);
});
console.log("\n");



//Placed Students
function placedStudents(student){
    return student.isPlaced === true;
}
let placed = collegeStudents.filter(placedStudents);
placed.forEach(function(student){
    console.log(student.name);
});
console.log("\n");



//Students from Hyderabad
function hyderabadStudents(student){
    return student.address.city === "Hyderabad";
}
let hyderabad = collegeStudents.filter(hyderabadStudents);
hyderabad.forEach(function(student){
    console.log(student.name);
});
console.log("\n");



//Bonus Challenge: Inventory Management
let inventory = [
    {
        id : 1,
        name : "Laptop",
        category : "Electronics",
        price : 60000,
        inStock : true,
    },
    {
        id : 2,
        name : "Mouse",
        category : "Electronics",
        price : 800,
        inStock : true,
    },
    {
        id : 3,
        name : "Keyboard",
        category : "Electronics",
        price : 1500,
        inStock : false,
    },
    {
        id : 4,
        name : "T-Shirt",
        category : "Clothing",
        price : 1200,
        inStock : true,
    },
    {
        id : 5,
        name : "Gold Ring",
        category : "Jewellery",
        price : 35000,
        inStock : false,
    },
    {
        id : 6,
        name : "Book",
        category : "Education",
        price : 600,
        inStock : true,
    },
];



//Add Product using push()
inventory.push({
    id : 7,
    name : "Monitor",
    category : "Electronics",
    price : 12000,
    inStock : true,
});



//Add Product using unshift()
inventory.unshift({
    id : 0,
    name : "Pen",
    category : "Stationery",
    price : 20,
    inStock : true,
});



//Remove Last Product
inventory.pop();



//Remove First Product
inventory.shift();



//Print Complete Inventory
inventory.forEach(function(product){
    console.log(product);
});
console.log("\n");



//Filter Electronics Products
function electronicItems(product){
    return product.category === "Electronics";
}
let electronicProducts = inventory.filter(electronicItems);
electronicProducts.forEach(function(product){
    console.log(product.name);
});
console.log("\n");



//Filter Products Below ₹10000
function cheapProducts(product){
    return product.price < 10000;
}
let affordable = inventory.filter(cheapProducts);

affordable.forEach(function(product){
    console.log(product.name);
});
console.log("\n");



//Filter Products In Stock
function availableProducts(product){
    return product.inStock === true;
}
let available = inventory.filter(availableProducts);
available.forEach(function(product){
    console.log(product.name);
});
console.log("\n");