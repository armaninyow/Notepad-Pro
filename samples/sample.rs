// Syntax class sample for Rust (Comment)
/* block comment */
/// Doc comment for the struct
#![allow(dead_code)]
#[derive(Debug, Clone)]

use std::collections::HashMap;
use std::fmt::{self, Display};

const MAX: usize = 100;
static GREETING: &str = "hello";

type Id = u64;

#[derive(Debug, Clone, PartialEq)]
pub struct Point {
    pub x: f64,
    pub y: f64,
}

pub enum Shape {
    Circle(f64),
    Rect { w: f64, h: f64 },
}

pub trait Area {
    fn area(&self) -> f64;
}

impl Area for Point {
    fn area(&self) -> f64 {
        self.x * self.y
    }
}

impl Point {
    pub fn new(x: f64, y: f64) -> Self {
        Self { x, y }
    }

    pub fn dist(&self, other: &Point) -> f64 {
        ((self.x - other.x).powi(2) + (self.y - other.y).powi(2)).sqrt()
    }
}

fn greet<'a>(name: &'a str, times: u32) -> String {
    format!("Hello, {}! \n\t\u{00e9}\x41 \"quoted\"", name)
}

fn main() {
    let dec: i32 = 123;
    let hex = 0xFF;
    let bin = 0b1010;
    let oct = 0o17;
    let flt: f64 = 3.14e-2;
    let big = 1_000_000u64;
    let yes = true;
    let no = false;
    let ch = 'x';
    let nl = '\n';
    let s = "string with \"escapes\" \\";
    let raw = r#"raw "string" no \escape"#;
    let bytes = b"bytes";
    let mut map: HashMap<String, Vec<i32>> = HashMap::new();
    let mut v: Vec<u8> = Vec::new();
    let opt: Option<i32> = None;
    let res: Result<i32, String> = Ok(1);
    let p = Point::new(1.0, 2.0);
    let _unused = p.dist(&Point { x: 0.0, y: 0.0 });

    println!("{} {:?}", greet("World", 2), p);
    v.push(1);
    map.insert(String::from("k"), vec![1, 2, 3]);

    for i in 0..10 {
        if i % 2 == 0 && yes || !no {
            continue;
        } else {
            break;
        }
    }
    while dec > 0 { break; }
    loop { break; }
    match opt {
        Some(n) if n > 0 => {}
        Some(_) => {}
        None => {}
    }
    if let Some(n) = opt { let _ = n; }
    let closure = |a: i32, b: i32| a + b;
    let r = closure(1, 2);
    let r2 = res.unwrap_or(0)?;
    unsafe { let _ = &v; }
    let x = dec as i64;
}

mod inner {
    pub(crate) fn helper() {}
}
