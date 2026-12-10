// Syntax class sample for TypeScript (Comment)
/* block comment */
import { Injectable } from '@angular/core';
import type { Config } from "./config";
export default class Base {}

const MAX: number = 100;
let counter: number = 0;

type ID = string | number;
type Pair<A, B> = { first: A; second: B };

enum Color { Red, Green }

interface Shape {
    readonly name: string;
    area(): number;
    optional?: boolean;
}

abstract class Animal implements Shape {
    private secret: number = 1;
    protected static count: number = 0;
    public readonly name: string;

    constructor(name: string, private age: number) {
        this.name = name;
    }

    abstract area(): number;

    speak(volume: number, times: number): string {
        return `${this.name} makes a noise ${times} times`;
    }

    get label(): string { return this.name; }
}

@Injectable({ providedIn: 'root' })
class Dog extends Animal {
    area(): number {
        super.speak(1, 2);
        return 0;
    }
}

function greet<T>(name: string, greeting: string = "Hello"): string {
    return greeting + ", " + name + "!\n\t\u00e9\x41 \"quoted\"";
}

const arrow = (a: number, b: number): number => a + b;
const obj = { key: 1, "quoted-key": 2, nested: { deep: true } };
const arr: number[] = [1, 2, 3];
const small = arr.filter(x => x < 3).map(y => y);
arr.forEach(item => { console.log(item); });
const num = 123, hex = 0xFF, bin = 0b1010, flt = 3.14e-2, big = 10n;
const yes = true, no = false, nothing = null, und = undefined;
const str: string = 'single "inner"';
const tpl = `template ${num + 1} done`;
let anything: any;
let unknownVal: unknown;
let nothingAtAll: void;
let dict: Record<string, Array<Map<string, number>>>;

async function main(): Promise<void> {
    const data = await fetch("https://example.com");
    console.log(data, Math.PI, JSON.stringify(obj));
    greet("World", "Hi");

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
    const casted = obj as unknown as Shape;
    const t = typeof counter, inst = obj instanceof Object;
    counter ??= 5;
    return obj?.nested?.deep;
}
