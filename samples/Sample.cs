// Syntax class sample for C# (Comment)
#region Imports
#nullable enable
using System;
using System.Collections.Generic;
#endregion

namespace Demo.App
{
    /// <summary>
    /// XML doc comment with <see cref="Sample"/> and <b>tags</b>.
    /// </summary>
    /// <param name="value">The value.</param>
    [Serializable]
    public interface IShape
    {
        double Area();
    }

    public abstract class Base
    {
        protected abstract void Run();
    }

    [Obsolete("demo", false)]
    public sealed class Sample : Base, IShape, IDisposable
    {
        private const int Max = 100;
        private readonly List<string> _items = new List<string>();
        public static readonly string Name = "sample";

        public int Count { get; set; }
        public string Label { get; private set; } = "x";

        public Sample(int count)
        {
            this.Count = count;
        }

        public double Area()
        {
            return Math.PI * this.Count;
        }

        protected override void Run()
        {
            base.ToString();
        }

        public void Dispose() { }

        public static async Task<int> Work(int a, string b)
        {
            await Task.Delay(10);
            return a;
        }

        public static void Main(string[] args)
        {
            int dec = 123, hex = 0xFF, bin = 0b1010;
            long big = 1_000_000L;
            double d = 3.14e-2;
            float f = 1.5f;
            decimal m = 9.99m;
            bool ok = true;
            object? nothing = null;
            char c = 'x';
            char nl = '\n';
            string s = "Hello \"world\"\t\u00e9\\";
            string empty = ""; // empty string
            string verbatim = @"C:\path\file";
            string interp = $"Value: {dec} and {s}";
            var sample = new Sample(5);
            var list = new Dictionary<string, int>();
            sample._items.Add(s);
            Console.WriteLine(sample.Area());

            for (int i = 0; i < 10; i++)
            {
                if (i % 2 == 0 && ok || !ok)
                {
                    continue;
                }
                else
                {
                    break;
                }
            }
            foreach (var item in sample._items) { dec++; }
            while (dec > 0) { dec--; }
            switch (dec)
            {
                case 1: break;
                default: break;
            }
            try
            {
                throw new InvalidOperationException("x");
            }
            catch (Exception e)
            {
                Console.WriteLine(e);
            }
            finally
            {
                dec = ok ? 1 : 2;
            }
            dec = dec ?? 0;
            bool isSample = sample is Sample;
            Func<int, int> sq = x => x * x;
            var typeName = nameof(Sample);
        }
    }

    enum Color { Red, Green }
    struct Point { public int X, Y; }
}
