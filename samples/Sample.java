// Syntax class sample for Java (Comment)
package com.example.demo;

import java.util.List;
import java.util.ArrayList;

/**
 * Doc comment for the class.
 *
 * @param <T> element type
 * @author Someone
 * @see java.util.List
 * @throws IllegalStateException when broken
 * Inline tag: {@link List} and {@code value} and {@inheritDoc}
 */
@FunctionalInterface
interface Shape {
    double area();
}

abstract class Base {
    protected abstract void run();
}

@SuppressWarnings("unchecked")
public class Sample extends Base implements Shape, Comparable<Sample> {
    private static final int MAX = 100;
    public static final String NAME = "sample";
    private final List<String> items = new ArrayList<>();
    private int count;

    /**
     * Computes something.
     * @param value the input value
     * @return the result
     * @throws IllegalArgumentException if negative
     */
    @Override
    public double area() {
        return Math.PI * this.count;
    }

    @Override
    protected void run() {
        super.toString();
    }

    @Override
    public int compareTo(Sample other) {
        return Integer.compare(count, other.count);
    }

    public static void main(String[] args) throws Exception {
        int dec = 123, hex = 0xFF, bin = 0b1010, oct = 017;
        long big = 1_000_000L;
        double d = 3.14e-2;
        float f = 1.5f;
        boolean ok = true;
        Object nothing = null;
        char c = 'x';
        char nl = '\n';
        String s = "Hello \"world\"\t\u00e9\\";
        String block = """
            Text block line one
            line two with "quotes" and \n escape
            """;
        Sample sample = new Sample();
        sample.items.add(s);
        if (dec < 3) sample.items.forEach(x -> x.length());
        Runnable task = () -> System.out.println("run");
        java.util.function.Function<Integer, Integer> inc = n -> n + 1;
        java.util.Comparator<String> cmp = (p, q) -> p.compareTo(q);
        String label = switch (dec) { case 1 -> "one"; default -> "other"; };
        System.out.println(sample.area());

        for (int i = 0; i < 10; i++) {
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
            throw new IllegalStateException("x");
        } catch (RuntimeException e) {
            e.printStackTrace();
        } finally {
            dec = ok ? 1 : 2;
        }
        synchronized (sample) { dec <<= 2; }
        boolean isSample = sample instanceof Sample;
    }

    enum Color { RED, GREEN }
}
