# Syntax class sample for Python (Comment)
import os
import sys as system
from typing import List, Dict, Optional

MAX_SIZE = 100


def decorator(fn):
    return fn


class Animal:
    """Docstring for the class."""

    count = 0

    def __init__(self, name, age=3):
        self.name = name
        self.age = age

    def speak(self, volume: int, times: int = 1) -> str:
        """Docstring for a method."""
        return f"{self.name} says {volume} x {times}"

    @property
    def label(self):
        return self.name

    @staticmethod
    def create(name):
        return Animal(name)

    @classmethod
    def build(cls, name):
        return cls(name)


class Dog(Animal):
    def speak(self, volume, times=1):
        super().speak(volume, times)


@decorator
def greet(name: str, greeting: str = "Hello") -> str:
    return greeting + ", " + name + "!\n\t\x41\u00e9 \"quoted\" \\"


def main():
    dec, hx, bn, ot = 123, 0xFF, 0b1010, 0o17
    fl = 3.14e-2
    cx = 2 + 3j
    big = 1_000_000
    s1 = 'single "inner"'
    s2 = "double"
    raw = r"C:\path\no\escape"
    byt = b"bytes"
    fstr = f"{dec} and {fl:.2f}"
    multi = """multi
    line string"""
    flag, other, nothing = True, False, None
    data = {"key": 1, "other": [1, 2, 3], "tuple": (1, 2)}
    items: List[int] = [1, 2, 3]
    mapping: Dict[str, Optional[int]] = {}
    squares = [x * x for x in range(10) if x % 2 == 0]
    fn = lambda a, b: a + b
    scores: Dict[str, int] = {"a": 1}
    print(len(items), os.path.join("a", "b"), system.argv)
    greet("World")

    for i in range(10):
        if i % 2 == 0 and flag or not other:
            continue
        elif i > 5:
            pass
        else:
            break
    while dec > 0:
        dec -= 1
    try:
        raise ValueError("x")
    except (ValueError, TypeError) as e:
        print(e)
    finally:
        dec = 1 if flag else 2
    with open("file.txt") as fh:
        text = fh.read()
    assert dec is not None
    del dec
    global MAX_SIZE
    yield 1


if __name__ == "__main__":
    main()
