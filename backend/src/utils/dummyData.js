export default {
  users: [
    {
      name: "Alice",
      email: "alice@example.com",
      password: "$2a$10$8c6tXy1PzP0v1sNmJr1Y0OB9gS2rKQGQY6EtdkEw3eR6UoWyNjj5C", // "password"
      address: "123 Pet St",
      coordinates: { type: "Point", coordinates: [77.5946, 12.9716] }
    }
  ],
  shops: [
    {
      name: "Happy Paws",
      category: "Pet Shop",
      address: "10 MG Road",
      coordinates: { type: "Point", coordinates: [77.5996, 12.9718] }
    }
  ],
  products: [
    {
      name: "Dog Food",
      category: "Food",
      price: 450,
      stock: 50,
      description: "Premium dog food"
    }
  ]
};