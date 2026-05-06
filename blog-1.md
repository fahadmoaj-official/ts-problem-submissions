<!-- Topics 1 -->

The `any` type in TypeScript is referred to as the "type safety hole" because when you use it, you completely disable the type checker. If you define a variable using `any`, then you are allowed to assign any value to it and TypeScript will not perform any checks at all.

```
 let data: any = "Hello, World!";
 console.log(data.length);

```

- This works, but if assigened a number then it would be a error at runtime

Using `unknown` is a better alternative for dealing with potentially unsafe input data because when you use `unknown`, you have to explicitly verify the type of the value in order to be able to work with it.

```
    let data: unknown = "Hello, World!";
    console.log(data.length);

```

- This will produce an error message during compilation because the TypeScript compiler doesn’t know the type of `data`.
- The only thing you can do is check the type of the value before doing anything like this:

```
    let data: unknown = "Hello, World!";
    if (typeof data === "string") {
        console.log(data.length);
    }

```

- Type Narrowing is a feature that lets you narrow down the type of a variable depending on particular conditions. Using `unknown` will ensure that you are always dealing with verified values, thus ensuring error-free code that does not produce any issues during execution.
