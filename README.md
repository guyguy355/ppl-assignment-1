# PPL Assignment 1

My solution to the first homework in Principles of Programming Languages at BGU (spring 2026).
It's a warm-up in functional style: TypeScript without loops or mutation, a small `Result` type
instead of exceptions, and a few list functions in L3 (the course's Scheme dialect).

## What's in here

| Part | File | What it is |
|---|---|---|
| 1 | this README | Theory questions (answers copied below) |
| 2 | `src/part2.ts` | `countVowels`, `isPalindrome`, `treeToSentence` written with Ramda / `map` / `filter` / `reduce` |
| 3 | `src/part3.ts` | `findResult` plus two versions of `returnSquaredIfFoundEven`, one with `bind` and one with `either` |
| 4 | `src/part4.l3` | `last-item`, `remove-last-item`, `rotate-nth`, `deep-reverse` in L3 |

`src/lib/result.ts` is the `Result<T>` type from the course (`makeOk`, `makeFailure`, `bind`, `either`).

## Running the tests

You need Node and npm.

```bash
npm install
npm test
```

That runs the Jest tests for parts 2 and 3 (33 tests, all passing). Part 4 has its own tests in
`tests/part4.test.l3`, which are written for Racket's `rackunit` and aren't run by `npm test`.

## Known issues

Part 4 doesn't load as is. `rotate-nth` has an `if` that closes too early (`(if (= n 0))`), and
`deep-reverse` takes a parameter called `l` but uses `lst` in the body. Both are small fixes;
I'm leaving the file as it was submitted.

## Part 1 answers

### 1.1 Paradigms

- **Imperative:** writing code as a list of commands that change the state step by step.
- **Object oriented:** uses objects that hold data and functions, which helps organize the code.
- **Functional:** uses functions that don't change data and always return the same result for the same input.

**How OOP improves on imperative:** it groups the code into objects, so it's easier to understand and reuse.

**How FP improves on OOP:** it avoids changing data, which makes the code simpler and easier to debug.

### 1.2 Refactor to FP

The task was to rewrite a loop that averages the prices of discounted products using only `map`,
`filter` and `reduce`, keeping the same signature:

```ts
const isProductDiscounted = (y: Product): boolean => y.discounted;

const getDiscountProducts = (inventory: Product[]): Product[] =>
  inventory.filter(isProductDiscounted);

const getProductsPrices = (inventory: Product[]): number[] =>
  inventory.map(p => p.price);

const getSumOfProducts = (inventory: Product[]): number =>
  getProductsPrices(inventory).reduce((sum, price) => sum + price, 0);

const getAveragePrice = (inventory: Product[]): number =>
  getSumOfProducts(inventory) / inventory.length;

const getDiscountedProductAveragePriceFP = (inventory: Product[]): number =>
  compose(getAveragePrice, getDiscountProducts)(inventory);
```

(One difference from the original: with no discounted products this gives `NaN` instead of `0`.)

### 1.3 Most general types

| Expression | Type |
|---|---|
| `(x, y) => x.some(y)` | `<T>(x: T[], y: (item: T) => boolean) => boolean` |
| `x => x.map(y => y * 2)` | `(x: number[]) => number[]` |
| `(x, y) => x.filter(y)` | `<T>(x: T[], y: (item: T) => boolean) => T[]` |
| `x => x.reduce((acc, cur) => acc + cur, 0)` | `(x: number[]) => number` |
| `(x, y) => x ? y[0] : y[1]` | `<T>(x: boolean, y: [T, T]) => T` |
| `(f, g) => x => f(g(x + 1))` | `<A, B>(f: (y: B) => A, g: (x: number) => B) => (x: number) => A` |

The project skeleton and tests were provided by the course staff.
