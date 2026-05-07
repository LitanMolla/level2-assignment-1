const filterEvenNumbers = (numbers: number[]): number[] => {
    const even: number[] = []
    numbers.forEach(num => {
        if (num % 2 == 0) {
            even.push(num)
        }
    })
    return even;
}

const reverseString = (input: string): string => {
    const reverse = input.split('').reverse().join('')
    return reverse;
}

type StringOrNumber = number | string
const checkType = (input: StringOrNumber) => {
    if (typeof input === "string") {
        return "String";
    } else if (typeof input === "number") {
        return "Number";
    }
}


const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
    return obj[key];
}

const user = {
    id: 1,
    name: "John Doe",
    age: 21,
};


interface Book {
    title: string;
    author: string;
    publishedYear: number;
}

const toggleReadStatus = (book: Book): Book & { isRead: boolean } => {
    return {
        ...book,
        isRead: true,
    };
}

const myBook = {
    title: "TypeScript Guide",
    author: "Jane Doe",
    publishedYear: 2024,
};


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

const student = new Student("Alice", 20, "A");

const getIntersection = (arr1: number[], arr2: number[]): number[] => {
    const result: number[] = [];
    for (let i = 0; i < arr1.length; i++) {
        for (let j = 0; j < arr2.length; j++) {
            let exists = false;

            for (let k = 0; k < result.length; k++) {
                if (result[k] === Number(arr1[i])) {
                    exists = true;
                }
            }

            if (Number(arr1[i]) === Number(arr2[j]) && !exists) {
                result.push(Number(arr1[i]));
            }
        }
    }
    return result;
}
