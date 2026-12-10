// Syntax class sample for C++ (Comment)
/* block comment (Comment) */
#include <stdio.h>
#include "local.h"
#define MAX_SIZE 100
#ifdef DEBUG
#endif

namespace demo {

template <typename T>
class Base {
public:
    virtual ~Base() {}
};

class Widget : public Base<int> {
private:
    static const int kCount = 42;
    int m_value;

public:
    explicit Widget(int value) : m_value(value) {}

    int GetValue() const { return this->m_value; }

    static void Print(const char* msg, unsigned long flags) {
        printf("Hello %s, 100%% done\n\t\x41\u00e9", msg);
        std::string s = "quote";
        char c = 'x';
        char nl = '\n';
        wchar_t w = L'w';
    }
};

enum class Color { Red, Green };
struct Point { double x, y; };
union Bits { int i; float f; };
typedef unsigned int uint;

}  // namespace demo

int main(int argc, char** argv) {
    demo::Widget w(10);
    demo::Widget* p = &w;
    int dec = 123, hex = 0xFF, bin = 0b1010, oct = 017;
    double fl = 3.14e-2;
    float f2 = 1.5f;
    bool ok = true;
    void* nothing = nullptr;
    int* np = NULL;
    size_t sz = sizeof(int);
    int win = TRUE, lose = FALSE;
    if (dec < 5 && p->GetValue()) { dec = 0; }
    const char* fn = __func__;
    int line = __LINE__;
    std::vector<int> v;
    auto lam = [&](int a, int b) { return a + b; };

    for (int i = 0; i < 10; ++i) {
        if (i % 2 == 0 && ok || !ok) {
            continue;
        } else {
            break;
        }
    }
    while (dec > 0) { dec--; }
    do { dec++; } while (dec < 3);
    switch (dec) {
        case 1: break;
        default: break;
    }
    try {
        throw 1;
    } catch (...) {
    }
    p->GetValue();
    w.GetValue();
    demo::Widget::Print("x", 0);
    dec = ok ? 1 : 2;
    dec <<= 2;
    dec |= 1;
    goto done;
done:
    return 0;
}
