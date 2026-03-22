import { useState } from "react";
import { Star, Flame, Leaf } from "lucide-react";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  spicy?: number;
  vegetarian?: boolean;
  popular?: boolean;
}

export function Menu() {
  const [activeCategory, setActiveCategory] = useState("appetizers");

  const categories = [
    { id: "appetizers", label: "Appetizers" },
    { id: "tandoor", label: "Tandoor Specials" },
    { id: "curries", label: "Curries" },
    { id: "biryani", label: "Biryani & Rice" },
    { id: "breads", label: "Breads" },
    { id: "desserts", label: "Desserts" },
    { id: "beverages", label: "Beverages" },
  ];

  const menuItems: Record<string, MenuItem[]> = {
    appetizers: [
      {
        name: "Samosa",
        description: "Crispy pastry filled with spiced potatoes and peas",
        price: "$6.99",
        vegetarian: true,
        popular: true,
      },
      {
        name: "Chicken Tikka",
        description: "Marinated chicken pieces grilled to perfection",
        price: "$10.99",
        spicy: 2,
        popular: true,
      },
      {
        name: "Paneer Pakora",
        description: "Cottage cheese fritters with mint chutney",
        price: "$8.99",
        vegetarian: true,
      },
      {
        name: "Onion Bhaji",
        description: "Crispy onion fritters with aromatic spices",
        price: "$7.99",
        vegetarian: true,
      },
      {
        name: "Mixed Platter",
        description: "Assortment of our favorite appetizers",
        price: "$16.99",
      },
    ],
    tandoor: [
      {
        name: "Tandoori Chicken",
        description: "Half chicken marinated in yogurt and spices, cooked in clay oven",
        price: "$18.99",
        spicy: 2,
        popular: true,
      },
      {
        name: "Chicken Tikka Masala",
        description: "Grilled chicken in creamy tomato sauce",
        price: "$17.99",
        spicy: 1,
        popular: true,
      },
      {
        name: "Lamb Seekh Kebab",
        description: "Minced lamb with herbs and spices, grilled on skewers",
        price: "$19.99",
        spicy: 2,
      },
      {
        name: "Paneer Tikka",
        description: "Cottage cheese marinated and grilled with bell peppers",
        price: "$15.99",
        vegetarian: true,
        spicy: 1,
      },
      {
        name: "Fish Tikka",
        description: "Fresh fish marinated in spices and grilled",
        price: "$20.99",
        spicy: 2,
      },
    ],
    curries: [
      {
        name: "Butter Chicken",
        description: "Tender chicken in rich creamy tomato sauce",
        price: "$16.99",
        spicy: 1,
        popular: true,
      },
      {
        name: "Lamb Rogan Josh",
        description: "Tender lamb in aromatic curry sauce",
        price: "$19.99",
        spicy: 2,
      },
      {
        name: "Palak Paneer",
        description: "Cottage cheese in creamy spinach sauce",
        price: "$14.99",
        vegetarian: true,
        popular: true,
      },
      {
        name: "Chicken Vindaloo",
        description: "Spicy chicken curry with potatoes",
        price: "$17.99",
        spicy: 3,
      },
      {
        name: "Chana Masala",
        description: "Chickpeas in tangy tomato and onion sauce",
        price: "$13.99",
        vegetarian: true,
      },
      {
        name: "Shrimp Curry",
        description: "Succulent shrimp in coconut curry sauce",
        price: "$21.99",
        spicy: 2,
      },
    ],
    biryani: [
      {
        name: "Chicken Biryani",
        description: "Fragrant basmati rice with tender chicken and aromatic spices",
        price: "$19.99",
        popular: true,
      },
      {
        name: "Lamb Biryani",
        description: "Premium lamb cooked with basmati rice and saffron",
        price: "$22.99",
      },
      {
        name: "Vegetable Biryani",
        description: "Mixed vegetables with fragrant rice and cashews",
        price: "$16.99",
        vegetarian: true,
      },
      {
        name: "Shrimp Biryani",
        description: "Succulent shrimp with aromatic rice",
        price: "$23.99",
      },
      {
        name: "Jeera Rice",
        description: "Basmati rice tempered with cumin seeds",
        price: "$5.99",
        vegetarian: true,
      },
    ],
    breads: [
      {
        name: "Naan",
        description: "Traditional leavened bread from tandoor",
        price: "$3.99",
        vegetarian: true,
        popular: true,
      },
      {
        name: "Garlic Naan",
        description: "Naan topped with fresh garlic and cilantro",
        price: "$4.99",
        vegetarian: true,
        popular: true,
      },
      {
        name: "Butter Naan",
        description: "Naan brushed with melted butter",
        price: "$4.49",
        vegetarian: true,
      },
      {
        name: "Cheese Naan",
        description: "Naan stuffed with melted cheese",
        price: "$5.99",
        vegetarian: true,
      },
      {
        name: "Roti",
        description: "Whole wheat flatbread",
        price: "$3.49",
        vegetarian: true,
      },
      {
        name: "Paratha",
        description: "Flaky layered whole wheat bread",
        price: "$4.99",
        vegetarian: true,
      },
    ],
    desserts: [
      {
        name: "Gulab Jamun",
        description: "Warm milk dumplings in sweet syrup",
        price: "$5.99",
        vegetarian: true,
        popular: true,
      },
      {
        name: "Rasmalai",
        description: "Soft cheese patties in sweet creamy milk",
        price: "$6.99",
        vegetarian: true,
      },
      {
        name: "Kheer",
        description: "Traditional rice pudding with cardamom and nuts",
        price: "$5.49",
        vegetarian: true,
      },
      {
        name: "Kulfi",
        description: "Traditional Indian ice cream with pistachios",
        price: "$6.49",
        vegetarian: true,
      },
      {
        name: "Mango Lassi",
        description: "Sweet yogurt drink with fresh mango",
        price: "$4.99",
        vegetarian: true,
      },
    ],
    beverages: [
      {
        name: "Masala Chai",
        description: "Traditional spiced tea",
        price: "$3.99",
        vegetarian: true,
      },
      {
        name: "Sweet Lassi",
        description: "Traditional yogurt drink",
        price: "$4.49",
        vegetarian: true,
      },
      {
        name: "Salt Lassi",
        description: "Savory yogurt drink",
        price: "$4.49",
        vegetarian: true,
      },
      {
        name: "Fresh Lime Soda",
        description: "Refreshing lime with soda water",
        price: "$3.99",
        vegetarian: true,
      },
      {
        name: "Soft Drinks",
        description: "Coke, Sprite, Fanta",
        price: "$2.99",
      },
      {
        name: "Bottled Water",
        description: "Still or sparkling",
        price: "$2.49",
      },
    ],
  };

  const SpicyIndicator = ({ level }: { level: number }) => (
    <div className="flex items-center gap-1">
      {[...Array(level)].map((_, i) => (
        <Flame key={i} className="w-4 h-4 text-red-500 fill-current" />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-amber-600 to-amber-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl mb-6">Our Menu</h1>
          <p className="text-xl text-amber-100 max-w-2xl mx-auto">
            Explore our extensive selection of authentic Indian dishes, crafted with
            traditional recipes and the finest ingredients
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <div className="sticky top-20 z-40 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto no-scrollbar py-4 gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-lg whitespace-nowrap transition-all ${
                  activeCategory === category.id
                    ? "bg-amber-600 text-white shadow-lg"
                    : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {menuItems[activeCategory]?.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl">{item.name}</h3>
                      {item.vegetarian && (
                        <Leaf className="w-4 h-4 text-green-600" />
                      )}
                      {item.popular && (
                        <Star className="w-4 h-4 text-amber-500 fill-current" />
                      )}
                    </div>
                    <p className="text-neutral-600 text-sm mb-2">
                      {item.description}
                    </p>
                    {item.spicy && <SpicyIndicator level={item.spicy} />}
                  </div>
                  <span className="text-xl text-amber-600 ml-4 flex-shrink-0">
                    {item.price}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legend */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-neutral-600">
            <div className="flex items-center gap-2">
              <Leaf className="w-4 h-4 text-green-600" />
              <span>Vegetarian</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500 fill-current" />
              <span>Popular Dish</span>
            </div>
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-red-500 fill-current" />
              <span>Spice Level</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
