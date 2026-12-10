// Syntax class sample for C (Comment)
/* block comment (Comment) */
#include <stdio.h>
#include <stdbool.h>
#include "local.h"
#define MAX_SIZE 100
#ifdef DEBUG
#endif

typedef unsigned int uint;
enum Color { RED, GREEN };
struct Point { double x, y; };
union Bits { int i; float f; };

static const int kCount = 42;
extern int g_shared;
volatile int g_flag;

static int add(int a, int b) {
    return a + b;
}

void print_msg(const char *msg, unsigned long flags) {
    printf("Hello %s, 100%% done\n\t\x41", msg);
    char c = 'x';
    char nl = '\n';
    wchar_t w = L'w';
}

int main(int argc, char **argv) {
    struct Point pt = {1.0, 2.0};
    struct Point *pp = &pt;
    int dec = 123, hex = 0xFF, bin = 0b1010, oct = 017;
    double fl = 3.14e-2;
    float f2 = 1.5f;
    long big = 100000L;
    bool ok = true;
    bool no = false;
    void *nothing = NULL;
    void *modern = nullptr; /* C23 */
    size_t sz = sizeof(int);
    int win = TRUE, lose = FALSE;
    const char *fn = __func__;
    const char *file = __FILE__;
    int line = __LINE__;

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
    pp->x = pt.y;
    print_msg("x", add(1, 2));
    dec = ok ? 1 : 2;
    dec <<= 2;
    dec |= 1;
    goto done;
done:
    return 0;
}
