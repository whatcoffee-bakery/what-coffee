export interface ProductCategory {
    id: string;
    name: string;
    description: string;
    image: string;
    imageAlt: string;
    imagePosition?: string;
    items: string[];
    note?: string;
    featured?: boolean;
}

export const productCategories: ProductCategory[] = [
    {
        id: "lunch-boxes",
        name: "Lunch Boxes & Salads",
        description:
            "Boxed lunches for meetings, banquets and staff meals. Every box comes with chips and fresh fruit, on croissant or ciabatta.",
        image: "/images/wholesale/p-sandwich.jpg",
        imageAlt: "A WhatCoffee sandwich on ciabatta with fruit and salad",
        items: [
            "Roast beef",
            "Pork",
            "Turkey",
            "Ham & Swiss",
            "Hummus wrap",
            "Vegetarian",
            "Chicken salad",
            "Vegetarian salad",
        ],
        note: "Gluten-free option available.",
        featured: true,
    },
    {
        id: "croissants",
        name: "Croissants",
        description:
            "Butter croissants laminated and baked every morning, in mini (1 to 1.5 oz) and full size (2.8 oz).",
        image: "/images/wholesale/p-croissant.jpg",
        imageAlt: "Fresh butter croissants",
        items: [
            "Plain butter",
            "Assorted",
            "Almond",
            "Pistachio",
            "Ham & cheese",
            "Chocolate banana",
        ],
        featured: true,
    },
    {
        id: "holiday-cookies",
        name: "Christmas & Holiday Cookies",
        description:
            "Seasonal cookies for guest rooms, lobbies, gift boxes and holiday events, alongside our everyday cookies.",
        image: "/images/wholesale/p-gingerbread.jpg",
        imageAlt: "Decorated gingerbread holiday cookies",
        items: ["Christmas cookies", "Flavor cookies", "Assorted cookies", "Gluten-free cookies"],
        featured: true,
    },
    {
        id: "breakfast-pastries",
        name: "Danish, Muffins & Scones",
        description:
            "Classic breakfast pastries in mini and full sizes for buffets, meeting rooms and coffee service.",
        image: "/images/wholesale/p-danish.jpg",
        imageAlt: "A fruit danish pastry",
        items: [
            "Assorted danish",
            "Flavor danish",
            "Muffins",
            "Scones",
            "Gluten-free & vegan options",
        ],
    },
    {
        id: "desserts",
        name: "Cakes & Desserts",
        description:
            "Individual desserts and whole cakes for banquets, weddings and catered events.",
        image: "/images/wholesale/p-tart.jpg",
        imageAlt: "A fruit tart",
        items: [
            "Fruit & berry tarts",
            "Mousse cakes",
            "Cupcakes",
            "Petit fours",
            "Cheesecakes",
            "Tiramisu",
            "Whole cakes",
        ],
    },
    {
        id: "bread",
        name: "Bread & Donuts",
        description: "Brioche buns and loaves, sourdough, whole wheat and filled donuts.",
        image: "/images/wholesale/p-donuts.jpg",
        imageAlt: "A filled donut with two lattes",
        items: ["Brioche buns", "Brioche loaf", "Sourdough", "Whole wheat", "Filled donuts"],
    },
    {
        id: "coffee",
        name: "House-Roasted Coffee",
        description:
            "Whole-bean coffee roasted in our own roastery for hotel lobbies, offices and cafés.",
        image: "/images/wholesale/p-coffee.jpg",
        imageAlt: "Bags of WhatCoffee house-roasted coffee",
        items: ["South Bay house blend", "San Francisco single origin", "Brazil decaf"],
    },
];
