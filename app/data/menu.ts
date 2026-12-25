export const menuCategories = [
  {
    name: "Pizza Menu",
    icon: "🍕",
    items: [
      "Cheese Pizza",
      "Pepperoni Pizza",
      "Sausage Pizza",
      "Supreme Pizza",
      "Veggie Pizza",
      "Buffalo Chicken Pizza",
      "Mac & Cheese Pizza",
      "BBQ Pork Pizza",
    ],
  },
  {
    name: "Pasta Menu",
    icon: "🍝",
    items: [
      "Baked Pasta",
      "Pasta with Marinara Sauce",
      "Pasta with Alfredo Sauce",
    ],
  },
  {
    name: "Wings Menu",
    icon: "🍗",
    items: [
      "Hot Buffalo Wings",
      "Mild Buffalo Wings",
      "Honey BBQ Wings",
      "Garlic Parmesan Wings",
      "Lemon Pepper Wings",
      "Naked Wings",
    ],
  },
  {
    name: "Salad Menu",
    icon: "🥗",
    items: ["Side Salad"],
  },
  {
    name: "Sides Menu",
    icon: "🍞",
    items: [
      "Garlic Cheesy Bread",
      "Pepperoni Poppers",
      "Jalapeño Poppers",
    ],
  },
  {
    name: "Desserts Menu",
    icon: "🍰",
    items: [
      "Cinnamon Rolls",
      "Fudge Brownies",
      "Apple Dessert",
    ],
  },
  {
    name: "Drinks Menu",
    icon: "🥤",
    items: [
      "20oz Drink",
      "Bottled Water",
      "Drink Pack",
    ],
  },
];

export function getMenuSlug(item: string) {
  return item
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

}
export const menuDetails: Record<
  string,
  {
    image: string;
    price: string;
    description: string;
    ingredients: string[];
  }
> = {
  "cheese-pizza": {
    image: "/images/cheese-pizza.png",
    price: "$7.99",
    description:
      "Cicis Cheese Pizza is a classic pizza topped with tomato sauce and melted cheese.",
    ingredients: ["Pizza crust", "Tomato sauce", "Cheese"],
  },

  "pepperoni-pizza": {
    image: "/images/pepperoni-pizza.png",
    price: "$7.99",
    description:
      "Cicis Pepperoni Pizza features a classic pizza crust topped with tomato sauce, melted cheese, and savory pepperoni slices.",
    ingredients: [
      "Pizza crust",
      "Tomato sauce",
      "Cheese",
      "Pepperoni",
    ],
  },
  "sausage-pizza": {
  image: "/images/sausage-pizza.png",
  price: "$7.99",
  description:
    "Cicis Sausage Pizza features savory sausage, melted cheese, and pizza sauce on a freshly baked crust.",
  ingredients: [
    "Pizza Crust",
    "Pizza Sauce",
    "Mozzarella Cheese",
    "Italian Sausage",
  ],
},
"supreme-pizza": {
  image: "/images/supreme-pizza-new.png",
  price: "$10.99",
  description:
    "Cicis Supreme Pizza is topped with pepperoni, sausage, vegetables, melted cheese, and pizza sauce.",
  ingredients: [
    "Pizza Crust",
    "Pizza Sauce",
    "Mozzarella Cheese",
    "Pepperoni",
    "Italian Sausage",
    "Green Peppers",
    "Onions",
  ],
},
"veggie-pizza": {
  image: "/images/veggie-pizza.png",
  price: "$10.99",
  description:
    "Cicis Veggie Pizza features a colorful mix of vegetables, melted mozzarella cheese, and pizza sauce on a freshly baked crust.",
  ingredients: [
    "Pizza Crust",
    "Pizza Sauce",
    "Mozzarella Cheese",
    "Green Peppers",
    "Onions",
    "Mushrooms",
    "Black Olives",
  ],
},
"buffalo-chicken-pizza": {
 image: "/images/buffalo-chicken-pizza-new.png",
  price: "$8.99",
  description:
    "Cicis Buffalo Chicken Pizza features tender chicken, tangy buffalo sauce, and melted mozzarella cheese on a freshly baked crust.",
  ingredients: [
    "Pizza Crust",
    "Buffalo Sauce",
    "Mozzarella Cheese",
    "Chicken",
  ],
},
"mac-cheese-pizza": {
  image: "/images/mac-cheese-pizza-new.png",
  price: "$8.99",
  description:
    "Cicis Mac & Cheese Pizza combines creamy macaroni and cheese with melted mozzarella on a freshly baked pizza crust.",
  ingredients: [
    "Pizza Crust",
    "Macaroni",
    "Cheese Sauce",
    "Mozzarella Cheese",
  ],
},
"bbq-pork-pizza": {
  image: "/images/bbq-pork-pizza-new.png",
  price: "$8.99",
  description:
    "Cicis BBQ Pork Pizza features savory pork, tangy barbecue sauce, and melted mozzarella cheese on a freshly baked crust.",
  ingredients: [
    "Pizza Crust",
    "BBQ Sauce",
    "Mozzarella Cheese",
    "Pork",
  ],
},
"baked-pasta": {
  image: "/images/Baked-pasta-new.png",
  price: "$5.99",
  description:
    "Cicis Baked Pasta is baked until hot and topped with melted cheese.",
  ingredients: [
    "Pasta",
    "Pasta Sauce",
    "Mozzarella Cheese",
  ],
},
"pasta-with-marinara-sauce": {
  image: "/images/pasta-marinara-s.png",
  price: "$4.99",
  description:
    "Cicis Pasta with Marinara Sauce features tender pasta tossed in a classic tomato-based marinara sauce.",
  ingredients: [
    "Pasta",
    "Marinara Sauce",
  ],
},
"pasta-with-alfredo-sauce": {
  image: "/images/pasta-alfredo-new.png",
  price: "$4.99",
  description:
    "Cicis Pasta with Alfredo Sauce features tender pasta tossed in a creamy, savory Alfredo sauce.",
  ingredients: [
    "Pasta",
    "Alfredo Sauce",
  ],
},
"hot-buffalo-wings": {
  image: "/images/hot-buffalo-wings-new.png",
  price: "$7.99",
  description:
    "Cicis Hot Buffalo Wings feature chicken wings tossed in a spicy, tangy buffalo sauce.",
  ingredients: [
    "Chicken Wings",
    "Hot Buffalo Sauce",
  ],
},
"mild-buffalo-wings": {
  image: "/images/mild-buffalo-wings-new.png",
  price: "$7.99",
  description:
    "Cicis Mild Buffalo Wings feature tender chicken wings tossed in a mild buffalo sauce.",
  ingredients: [
    "Chicken Wings",
    "Mild Buffalo Sauce",
  ],
},
"honey-bbq-wings": {
  image: "/images/honey-bbq-wings.png",
 price: "$7.99",
  description:
    "Cicis Honey BBQ Wings feature chicken wings tossed in a sweet, smoky BBQ sauce.",
  ingredients: [
    "Chicken Wings",
    "Honey BBQ Sauce",
  ],
},
"garlic-parmesan-wings": {
  image: "/images/garlic-parmesan-wings.png",
  price: "$7.99",
  description:
    "Cicis Garlic Parmesan Wings feature chicken wings tossed in a savory garlic and Parmesan sauce.",
  ingredients: [
    "Chicken Wings",
    "Parmesan and Romano Cheese",
    "Garlic",
    "Butter Flavor Topping",
  ],
},
"lemon-pepper-wings": {
  image: "/images/lemon-pepper-wings-new.png",
  price: "$7.99",
  description:
    "Cicis Lemon Pepper Wings feature crispy chicken wings seasoned with lemon and black pepper.",
  ingredients: [
    "Chicken Wings",
    "Lemon Pepper Seasoning",
  ],
},
"naked-wings": {
  image: "/images/naked-wings-new.png",
  price: "$7.99",
  description:
    "Cicis Naked Wings are crispy chicken wings served without a sauce coating.",
  ingredients: [
    "Chicken Wings",
  ],
},
"side-salad": {
  image: "/images/side-salad-new.png",
  price: "$4.99",
  description:
    "Cicis Side Salad is a small salad with garden lettuce, tomatoes, croutons, and your choice of dressing.",
  ingredients: [
    "Garden Lettuce",
    "Tomatoes",
    "Croutons",
    "Choice of Dressing",
  ],
},
  "garlic-cheesy-bread": {
    image: "/images/garlic-cheesy-bread.png",
    price: "$6.99",
    description:
      "Cicis Garlic Cheesy Bread features tender breadsticks topped with melted cheese, garlic butter and Parmesan oregano seasoning.",
    ingredients: [
      "Pan dough",
      "Garlic butter",
      "Mozzarella cheese",
      "Parmesan cheese",
      "Oregano seasoning",
    ],
  },
    "pepperoni-poppers": {
    image: "/images/pepperoni-poppers-new.png",
    price: "$5.99",
    description:
      "Cicis Pepperoni Poppers are baked pizza dough bites filled with pepperoni and melted cheese, brushed with garlic butter. Each order includes 12 poppers and a choice of ranch or marinara dipping sauce.",
    ingredients: [
      "Pizza dough",
      "Pepperoni",
      "Mozzarella cheese",
      "Garlic butter",
    ],
  },
    "jalapeno-poppers": {
    image: "/images/jalapeno-poppers.png",
    price: "$5.99",
    description:
      "Cicis Jalapeño Poppers are baked dough bites filled with jalapeños and cheese, then brushed with garlic butter. Each order includes 12 poppers and a choice of ranch or marinara dipping sauce.",
    ingredients: [
      "Pizza dough",
      "Jalapeños",
      "Cheese",
      "Garlic butter",
    ],
  },
    "cinnamon-rolls": {
    image: "/images/cinnamon-rolls-new.png",
    price: "$6.99",
    description:
      "Cicis Cinnamon Rolls are soft, buttery mini rolls baked fresh and topped with a sweet icing drizzle.",
    ingredients: [
      "Dough",
      "Cinnamon",
      "Sugar",
      "Butter",
      "Sweet icing",
    ],
  },
    "fudge-brownies": {
    image: "/images/fudge-brownies.png",
    price: "$6.99",
    description:
      "Cicis Fudge Brownies are rich, fudgy chocolate brownies dusted with powdered sugar.",
    ingredients: [
      "Chocolate",
      "Flour",
      "Sugar",
      "Eggs",
      "Powdered sugar",
    ],
  },
    "apple-dessert": {
    image: "/images/apple-dessert.png",
    price: "$7.99",
    description:
      "Cicis Apple Dessert features a buttery crust topped with warm cinnamon apples, sweet crumbs and a drizzle of icing.",
    ingredients: [
      "Dessert crust",
      "Apples",
      "Cinnamon",
      "Crumb topping",
      "Sweet icing",
    ],
  },
  "20oz-drink": {
  image: "/images/20oz-drink.png",
  price: "$2.19",
  description:
    "Cicis 20oz Drink is a refreshing beverage to enjoy with your favorite pizza and sides.",
  ingredients: ["Varies by drink selection"],
},
"bottled-water": {
  image: "/images/bottled-water-new.png",
  price: "$1.69",
  description:
    "Cicis Bottled Water is a refreshing beverage to enjoy with your pizza and sides.",
  ingredients: ["Water"],
},
"drink-pack": {
  image: "/images/drink-pack.png",
  price: "$9.99",
  description:
    "Cicis Drink Pack includes four 30oz drinks of your choice at a discounted price.",
  ingredients: ["Four 30oz drinks of your choice"],
},
};