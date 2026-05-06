<!-- Topics 2 -->


The Pick and Omit utility types introduced in TypeScript allow you to create a custom type out of a master interface without duplicating any code.
- `Pick` helps you create custom types out of existing interfaces using only selected properties. This way, we can create custom types with just the properties which we want without use full inteface
```
interface User {
    id: number;
    name: string;
    email: string;
    age: number;
}
type UserPreview = Pick<User, "id" | "name">;

```
- `Omit` allows you to create a new type by excluding specific properties from an existing interface. 

```
interface User {
    id: number;
    name: string;
    email: string;
    age: number;
}
type UserWithoutEmail = Omit<User, "email">;
```

- `Pick` and `Omit` both have their usage in creating custom types based on existing interfaces using only those properties you want to use. This way, you can make sure that code not repeated helped on `DRY` (Don't Repeat Yourself).