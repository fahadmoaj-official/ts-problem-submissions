// Problem 1:
function filterEvenNumbers(Myarr: number[]): number[] {
  return Myarr.filter((num) => num % 2 === 0);
}

// Problem 2:
function reverseString(Mystring: string): string {
  return Mystring.split("").reverse().join("");
}

// Problem 3:

type StringOrNumber = string | number;

function checkType(value: StringOrNumber): void {
  if (typeof value === "string") {
    console.log("String");
  } else if (typeof value === "number") {
    console.log("Number");
  }
}

// Problem 4:

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// Problem 5:

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

function toggleReadStatus(obj: Book): Book & { isRead: boolean } {
  return {
    ...obj,
    isRead: true,
  };
}

// Problem 6:

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;
  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

// Problem 7:

function getIntersection (arr1: number[], arr2: number[]): number[] {
     return arr1.filter(num => arr2.includes(num));
}
