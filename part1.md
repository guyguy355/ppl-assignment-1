## Part 1: Theoretical Questions

Submit the solution to this part as `part1.md`.

### [25 points] Question 1.1

1. Explain in simple words the following programming paradigms:
   1. [5 points] Imperative
   Imperative programming is writing code as a list of commands that change the state step by step
   1. [5 points] Object Oriented
   Object oriented programming uses objects that have data and functions, and helps organize the code better
   1. [5 points] Functional
   Functional programming uses functions that do not change data and always return the same result for the same input
1. [5 points] How does the object oriented paradigm improve over the imperative paradigm?
    OOP improves imperative programming by organizing the code into objects, so it is easier to understand and reuse
1. [5 points] How does the functional paradigm improve over the object oriented paradigm?
    Functional programming improves over OOP by avoiding changes in data, which makes the code simpler and easier to debug

### [10 points] Question 1.2

Consider the following TypeScript function, which calculates the average price of all discounted products in a given inventory.

```ts
type Product = {
  name: string;
  price: number;
  discounted: boolean;
};

const getDiscountedProductAveragePrice = (inventory: Product[]): number => {
  let discountedPriceSum = 0;
  let discountedProductsCount = 0;

  for (const product of inventory) {
    if (product.discounted) {
      discountedPriceSum += product.price;
      discountedProductsCount++;
    }
  }

  if (discountedProductsCount === 0) {
    return 0;
  }

  return discountedPriceSum / discountedProductsCount;
};

// our answer
const isProductDiscounted = (y: Product): boolean => y.discounted;

const getDiscountProducts = (inventory: Product[]): Product[] =>  inventory.filter(isProductDiscounted);

const getProductsPrices = (inventory: Product[]): number[] => inventory.map(p => p.price);

const getSumOfProducts = (inventory: Product[]): number => getProductsPrices(inventory).reduce((sum, price) => sum + price, 0); 

const getAveragePrice = (inventory: Product[]): number => getSumOfProducts(inventory) / inventory.length; 


const getDiscountedProductAveragePriceFP =   (inventory: Product[]): number => compose(getAveragePrice, getDiscountProducts)(inventory);
```

This function uses an imperative approach with loops and conditional statements.

Refactor the function `getDiscountedProductAveragePrice` to adhere to the Functional Programming paradigm. Utilize the built-in array methods `map`, `filter`, and `reduce` to achieve the same functionality without explicit iteration and conditional checks.
Write the new function under the name `getDiscountedProductAveragePriceFP`.

**Important**: the new function should have the same signature.

**Note**: there are no tests for this question, and it will not be executed. The task here is to write the code in a functional way.

### [18 points] Question 1.3

Write the most general type for each expression, using type variables where applicable.
Guidelines:

- Arrays must be homogeneous.
- Arithmetic operations must be performed on numbers.
- Use generics where possible.
- Avoid using `any`.

1. [3 points] `(x, y) => x.some(y)`
    <T>(x: T[], y: (item: T) => boolean) => boolean
2. [3 points] `x => x.map(y => y * 2)`
    (x:number[]) => number[]
3. [3 points] `(x, y) => x.filter(y)`
    <T>(x: T[] , y : (item:T) => boolean) => T[]
4. [3 points] `x => x.reduce((acc, cur) => acc + cur, 0)`
    (x : number[]) => number
5. [3 points] `(x, y) => x ? y[0] : y[1]`
    <T>(x: boolean , y:[T,T]) => T
6. [3 points] `(f,g) => x => f(g(x+1))`
    <A, B>(f: (y: B) => A, g: (x: number) => B) => (x: number) => A
