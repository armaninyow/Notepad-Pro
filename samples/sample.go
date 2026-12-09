// Syntax class sample for Go (Comment)
/* block comment */
package main

import (
	"fmt"
	"strings"
)

const Max = 100
const Pi float64 = 3.14159

var counter int
var names = []string{"a", "b"}

type Shape interface {
	Area() float64
}

type Point struct {
	X, Y float64
	Name string
}

type ID int64

func (p Point) Area() float64 {
	return p.X * p.Y
}

func (p *Point) Move(dx, dy float64) {
	p.X += dx
	p.Y += dy
}

func greet(name string, times int) string {
	return fmt.Sprintf("Hello, %s! \n\t\u00e9\x41 \"quoted\"", name)
}

func main() {
	dec := 123
	hex := 0xFF
	bin := 0b1010
	oct := 0o17
	flt := 3.14e-2
	big := 1_000_000
	yes, no := true, false
	var nothing *Point = nil
	ch := 'x'
	nl := '\n'
	s := "string with \"escapes\" \\"
	raw := `raw string \no escape`
	m := map[string][]int{"k": {1, 2, 3}}
	ch2 := make(chan int, 10)
	p := Point{X: 1, Y: 2}
	p.Move(1, 1)
	fmt.Println(greet("World", 2), strings.ToUpper(s), len(names), p.Area())

	for i := 0; i < 10; i++ {
		if i%2 == 0 && yes || !no {
			continue
		} else {
			break
		}
	}
	for k, v := range m {
		_, _ = k, v
	}
	switch dec {
	case 1:
		fallthrough
	default:
	}
	go func() { ch2 <- 1 }()
	defer close(ch2)
	select {
	case v := <-ch2:
		_ = v
	default:
	}
	var iface interface{} = p
	if sh, ok := iface.(Shape); ok {
		_ = sh
	}
	_, _, _, _, _, _, _ = hex, bin, oct, flt, big, ch, nl
	_, _ = raw, nothing
	goto end
end:
}
