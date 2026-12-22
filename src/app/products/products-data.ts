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
        image: "/images/wholesale/sandwich-monroe.jpg",
        imageAlt: "A WhatCoffee sandwich on ciabatta",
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
        image: "/images/wholesale/butter-croissant.jpg",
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
        image: "/images/wholesale/holiday-gingerbread.jpg",
        imageAlt: "Decorated gingerbread holiday cookies",
        items: ["Christmas cookies", "Flavor cookies", "Assorted cookies", "Gluten-free cookies"],
        featured: true,
    },
    {
        id: "breakfast-pastries",
        name: "Danish, Muffins & Scones",
        description:
            "Classic breakfast pastries in mini and full sizes for buffets, meeting rooms and coffee service.",
        image: "/images/wholesale/fruit-danish.jpg",
        imageAlt: "Fruit danish pastries",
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
        image: "/images/wholesale/fruit-tart.jpg",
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
        image: "/images/wholesale/donut-latte.jpg",
        imageAlt: "A filled donut next to a latte",
        items: ["Brioche buns", "Brioche loaf", "Sourdough", "Whole wheat", "Filled donuts"],
    },
    {
        id: "coffee",
        name: "House-Roasted Coffee",
        description:
            "Whole-bean coffee roasted in our own roastery for hotel lobbies, offices and cafés.",
        image: "/images/wholesale/beans-southbay.jpg",
        imageAlt: "A bag of WhatCoffee South Bay blend",
        items: ["South Bay house blend", "San Francisco single origin", "Brazil decaf"],
    },
];
