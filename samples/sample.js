// Syntax class sample for JavaScript (Comment)
/* block comment */
import { readFile } from 'fs';
import path from "path";
export default class Base {}

const MAX = 100;
let counter = 0;
var legacy = undefined;

class Animal {
    #secret = 1;
    static count = 0;

    constructor(name) {
        this.name = name;
    }

    speak(volume, times) {
        return `${this.name} makes a noise ${times} times`;
    }

    get label() { return this.name; }
    static create(name) { return new Animal(name); }
}

class Dog extends Animal {
    speak() {
        super.speak(1, 2);
    }
}

function greet(name, greeting) {
    return greeting + ", " + name + "!\n\t\u00e9\x41 \"quoted\"";
}

const arrow = (a, b) => a + b;
const obj = { key: 1, "quoted-key": 2, nested: { deep: true } };
const arr = [1, 2, 3];
const small = arr.filter(x => x < 3).map(y => y);
arr.forEach(item => { console.log(item); });
const num = 123, hex = 0xFF, bin = 0b1010, flt = 3.14e-2, big = 10n;
const re = /ab+c/gi;
const yes = true, no = false, nothing = null, und = undefined, nan = NaN;
const str = 'single "inner"';
const tpl = `template ${num + 1} done`;

async function main() {
    const data = await fetch("https://example.com");
    console.log(data, Math.PI, JSON.stringify(obj));
    greet("World", "Hello");
    document.getElementById("x").addEventListener("click", () => {});

    for (let i = 0; i < arr.length; i++) {
        if (i % 2 === 0 && yes || !no) {
            continue;
        } else {
            break;
        }
    }
    for (const x of arr) { counter += x; }
    while (counter > 0) { counter--; }
    switch (counter) {
        case 1: break;
        default: break;
    }
    try {
        throw new Error("x");
    } catch (e) {
        console.error(e);
    } finally {
        counter = yes ? 1 : 2;
    }
    const t = typeof counter, inst = obj instanceof Object;
    counter ??= 5;
    const copy = { ...obj };
    return obj?.nested?.deep;
}

@decorator
class Decorated {}
