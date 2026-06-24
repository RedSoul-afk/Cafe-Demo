import { useMemo, useState } from 'react'
import './App.css'

const initialMenuItems = [
  {
    section: 'Starters',
    name: 'Home Style Maggi',
    description: 'Maggi cooked to perfection with a light seasoning for a quick and satisfying bite.',
    price: '170',
  },
  {
    section: 'Starters',
    name: 'Tadka Maggi',
    description: 'A spicy, flavorful twist on classic Maggi with veggies tossed in aromatic spices, butter and a fragrant tadka.',
    price: '240',
  },
  {
    section: 'Starters',
    name: 'Egg Maggi',
    description: 'Served with fluffy scrambled eggs or a runny fried egg on top.',
    price: '240',
  },
  {
    section: 'Starters',
    name: 'Classic Fries',
    description: 'Salted fries served with garlic aioli.',
    price: '220',
  },
  {
    section: 'Starters',
    name: 'Peri Peri Fries',
    description: 'Peri peri seasoned fries served with hot pepper sauce.',
    price: '240',
  },
  {
    section: 'Starters',
    name: 'Cheese Garlic Bun',
    description: 'Garlic butter spread on buns, topped with Mozzarella and baked.',
    price: '200',
  },
  {
    section: 'Starters',
    name: 'Korean Bun',
    description: 'Freshly baked bun, cream cheese, butter glaze and herbs.',
    price: '240',
  },
  {
    section: 'Starters',
    name: 'Exotic Bun',
    description: 'Flavored butter with veggies and cheese.',
    price: '230',
  },
  {
    section: 'Starters',
    name: 'Potato Wedges With Hot Sauce',
    description: 'Crispy fried potato wedges served with hot pepper sauce.',
    price: '260',
  },
  {
    section: 'Starters',
    name: 'Vegetable Cheese Croquettes',
    description: 'Fresh vegetables and melted cheese, coated in a crispy golden crust served with a dip.',
    price: '280',
  },
  {
    section: 'Starters',
    name: 'Falafel Shots',
    description: 'Crispy fried chickpea herb fritters served with hummus and tomato salsa.',
    price: '300',
  },
  {
    section: 'Starters',
    name: 'Chillaquiles',
    description: 'In house nachos, tomato salsa, baked bean, paprika, guacamole, sour cream and fresh coriander leaves.',
    price: '360',
  },
  {
    section: 'Starters',
    name: 'Burrata And Smoked Tomato Jam',
    description: 'Burrata, slow cooked smoked tomato compote, pesto and toasted bun.',
    price: '580',
  },
  {
    section: 'Starters',
    name: 'Chicken Cheese Croquettes',
    description: 'Chicken and melted cheese, coated in a crispy golden crust served with a dip.',
    price: '360',
  },
  {
    section: 'Starters',
    name: 'Chicken Popcorn',
    description: 'Crispy golden brown bite sized chicken pieces, perfectly seasoned and fried and served with dip.',
    price: '360',
  },
  {
    section: 'Starters',
    name: 'Chicken Strips',
    description: 'Tender, juicy chicken fillets coated in a crispy golden batter served hot with dip.',
    price: '400',
  },
  {
    section: 'Starters',
    name: 'Fish Fingers With Tartar Sauce',
    description: 'Crispy battered fish finger served with japanese tartare dip and spicy ponzu.',
    price: '480',
  },
  {
    section: 'Burgers',
    name: 'Aloo Tikki Burger',
    description: 'Freshly baked bun with creamy mashed potato patty, oozing with melted cheese and served with fries.',
    price: '330',
  },
  {
    section: 'Burgers',
    name: 'Reborn Cottage Cheese Burger',
    description: 'Freshly baked bun, peri peri cottage cheese patty, lettuce, cheese, gherkins and peri peri sauce, served with fries.',
    price: '330',
  },
  {
    section: 'Burgers',
    name: 'Grab And Go',
    description: '[Veg preparation] Freshly baked bun, guacamole, Feta, sunny side up, paprika, Cheddar ranch sauce served with fries.',
    price: '360',
  },
  {
    section: 'Burgers',
    name: 'Broasted Chicken Burger',
    description: 'Freshly baked bun, peri peri mayo, crispy chicken, lettuce, roasted bell pepper and cheese.',
    price: '420',
  },
  {
    section: 'Burgers',
    name: 'Mutton Burger',
    description: 'Keema patty, Cheddar slice, caramelized onion and lettuce.',
    price: '520',
  },
  {
    section: 'Sandwiches',
    name: 'Bombay Diaries Sandwich',
    description: 'Grilled classic Bombay style masala mint chutney. Served with mint chutney.',
    price: '270',
  },
  {
    section: 'Sandwiches',
    name: 'Paneer Tikka Sandwich',
    description: 'Grilled bread, tandoori mayo, onion, grilled paneer, bell pepper and cheese. Served with Fries',
    price: '300',
  },
  {
    section: 'Sandwiches',
    name: 'Spinach Corn & Mushroom Sandwich',
    description: 'Grilled bread, mushroom, corn and spinach with Mozzarella. Served with fries.',
    price: '300',
  },
  {
    section: 'Sandwiches',
    name: 'Chicken Tikka Sandwich',
    description: 'Grilled bread, marinated chicken in Indian spices, mayo and cheese.',
    price: '400',
  },
  {
    section: 'Sourdough Toasts',
    name: 'Hummus Toast',
    description: 'Topped with creamy hummus, mushroom tossed in balsamic vinegar and red paprika.',
    price: '350',
  },
  {
    section: 'Sourdough Toasts',
    name: 'Pesto Avocado Toast',
    description: 'Topped with pesto, guacamole with cherry tomato, basil leaves and barbeque sauce.',
    price: '420',
  },
  {
    section: 'Sourdough Toasts',
    name: 'Sauteed Vegetable Toast',
    description: 'Korean cream cheese on toast topped with sauteed mushroom, broccoli, bell peppers & sun dried tomato.',
    price: '440',
  },
  {
    section: 'Sourdough Toasts',
    name: 'Chicken Vegetable Toast',
    description: 'A flavourful combination of tender chicken, fresh vegetables, pesto, topped with Parmesan.',
    price: '440',
  },
  {
    section: 'Sourdough Toasts',
    name: 'Sourdough Platter',
    description: 'Hummus Toast+Pesto Avocado Toast+Sauteed Veg Toast [1 Slice]',
    price: '540',
  },
  {
    section: 'French Toasts',
    name: 'Classic French Toast',
    description: '[Veg preparation] Served with maple syrup.',
    price: '260',
  },
  {
    section: 'French Toasts',
    name: 'Nutella French Coast',
    description: 'Served With Nutella and Ice Cream',
    price: '280',
  },
  {
    section: 'French Toasts',
    name: 'Biscoff French Toast',
    description: 'Served With Biscoff and Ice Cream',
    price: '320',
  },
  {
    section: 'Salads',
    name: 'Classic Caesar Salad',
    description: 'Fresh assorted lettuce, caesar dressing, garlic flavoured croutons, evoo and Parmesan shavings.',
    price: '260',
  },
  {
    section: 'Salads',
    name: 'Classic Roasted Vegetable Salad',
    description: 'Sautéed Veggies, Hot Pepper Dressing & Tomato Salsa',
    price: '270',
  },
  {
    section: 'Salads',
    name: 'Hot Quinoa Salad',
    description: 'Quinoa salad includes a mix of sautéed vegetables tossed with mustard seeds and quinoa.',
    price: '290',
  },
  {
    section: 'Salads',
    name: 'Cold Quinoa Salad',
    description: 'Chilled quinoa combined with fresh oranges, avocado, bell peppers, cucumber, olive oil, lemon and mustard dressing.',
    price: '360',
  },
  {
    section: 'Salads',
    name: 'Zingy Hummus Salad',
    description: 'Creamy hummus meets crispy veggies, beetroot pickle, fresh salad.',
    price: '360',
  },
  {
    section: 'Salads',
    name: 'Chicken Caesar Salad',
    description: 'Fresh assorted lettuce, pulled chicken, caesar dressing, garlic flavored croutons, evoo and Parmesan shavings.',
    price: '320',
  },
  {
    section: 'Salads',
    name: 'Citrus Clover',
    description: 'Succulent chicken, fresh oranges, baby spinach, and toasted almonds drizzled with a citrus mint dressing.',
    price: '330',
  },
  {
    section: 'Pasta',
    name: 'Aglio E Olio',
    description: 'Spaghetti, olive oil, garlic, cherry tomatoes and Parmesan cheese.',
    price: '360',
  },
  {
    section: 'Pasta',
    name: 'Alfredo Pasta',
    description: 'White sauce, veggies and cheese.',
    price: '390',
  },
  {
    section: 'Pasta',
    name: 'Romesco Pasta',
    description: 'Marinara sauce, cream, veggies and cheese.',
    price: '390',
  },
  {
    section: 'Pasta',
    name: 'Mushroom Marsala Pasta',
    description: 'Mushroom gravy, cream and cheese.',
    price: '400',
  },
  {
    section: 'Pasta',
    name: 'Pesto Pasta',
    description: 'Basil pesto, sundried tomato, veggies and cheese.',
    price: '420',
  },
  {
    section: 'Pasta',
    name: 'Pink Sauce Pasta',
    description: 'Pasta tossed in pink sauce and veggies.',
    price: '420',
  },
  {
    section: 'Super Bowls',
    name: 'Buddha Bowl',
    description: 'Fried rice, guacamole, tomato salsa, potato wedges, paprika chilli and sauteed veggies.',
    price: '480',
  },
  {
    section: 'Super Bowls',
    name: 'Green Thai Curry Bowl',
    description: 'Rice, coconut flavored green curry. Vegetables and chilli oil.',
    price: '480',
  },
  {
    section: 'Super Bowls',
    name: 'Mediterranean Bowl',
    description: 'Hummus, tzatziki, pickled salad, falafel and pita.',
    price: '480',
  },
  {
    section: 'Super Bowls',
    name: 'Indian Cottage Cheese Bowl',
    description: 'Grilled cottage cheese, sauteed vegetables, rice served with makhani gravy.',
    price: '480',
  },
  {
    section: 'Super Bowls',
    name: 'Katsu Curry Bowl',
    description: 'Crispy golden fried eggplant served with rice and a flavorful Japanese curry.',
    price: '480',
  },
  {
    section: 'Super Bowls',
    name: 'Mediterranean Keema Masala Bowl',
    description: 'Creamy hummus, masala mutton keema & pita bread.',
    price: '480',
  },
  {
    section: 'Super Bowls',
    name: 'Chicken Chettinad Bowl',
    description: 'South Indian signature chicken preparation, fresh ground spices and herbs served with rice.',
    price: '480',
  },
  {
    section: 'Super Bowls',
    name: 'Chicken Ghee Roast Bowl',
    description: 'Spicy, aromatic chicken cooked in ghee with a blend of traditional spices with steamed rice.',
    price: '500',
  },
  {
    section: 'Super Bowls',
    name: 'Grilled Chicken Bowl',
    description: 'Herb rice, grilled chicken, veggies, baked cheese potato and creamy cajun/wild mushroom sauce.',
    price: '500',
  },
  {
    section: 'Super Bowls',
    name: 'Butter Chicken Bowl',
    description: 'Chicken in velvety makhani gravy, rice and pickled onion.',
    price: '550',
  },
  {
    section: 'Super Bowls',
    name: 'Red Thai Curry Bowl',
    description: 'Rice, coconut flavored chicken curry with thai herbs and basii leaves.',
    price: '550',
  },
  {
    section: 'Super Bowls',
    name: 'Chicken Katsu Curry Bowl',
    description: 'Crispy golden fried chicken cutlet served with rice and flavorful Japanese curry.',
    price: '600',
  },
  {
    section: 'Super Bowls',
    name: 'Lemon Caper Fish Bowl',
    description: 'Grilled fish fillet, chimichurri, sauteed veggies, garlic tossed potatoes, rice and lemon caper sauce.',
    price: '600',
  },
  {
    section: 'Super Bowls',
    name: 'Chili Garlic Fish Bowl',
    description: 'Grilled fish fillet, chimichuri, sauteed veggies, garlic tossed potatoes, rice and chilli garlic sauce.',
    price: '600',
  },
  {
    section: 'Super Bowls',
    name: 'Fish Korma',
    description: 'Sauteed rice with coriander, tender fish, served with zucchini sauce.',
    price: '600',
  },
  {
    section: 'Smoothie Bowls',
    name: 'Oats And Apple Bowl',
    description: 'Soaked oats, apples and hung curd.',
    price: '350',
  },
  {
    section: 'Smoothie Bowls',
    name: 'Banana And Berry Bowl',
    description: 'Banana, berry and coconut milk.',
    price: '350',
  },
  {
    section: 'Egg Specials',
    name: 'Kerala Egg Roast On Toast',
    description: 'Toasted bread, Kerala spiced masala egg & hot pepper sauce.',
    price: '250',
  },
  {
    section: 'Egg Specials',
    name: 'Classic Masala Omelette',
    description: 'Omelette, sauteed vegetables. Baked beans and toasted bread.',
    price: '260',
  },
  {
    section: 'Egg Specials',
    name: 'Turkish Eggs',
    description: 'Yoghurt spread, crushed cumin, poached eggs, & grilled sourdough.',
    price: '300',
  },
  {
    section: 'Egg Specials',
    name: 'Scrambled Eggs',
    description: 'Eggs served with baked beans, veggies, mashed potatoes and toasted bread.',
    price: '300',
  },
  {
    section: 'Egg Specials',
    name: 'Shakshouka',
    description: 'Eggs poached in a tomato sauce, peppers, onion and garlic spiced with cumin served with a grilled bun.',
    price: '330',
  },
  {
    section: 'Egg Specials',
    name: 'Mushroom Cheese Omelette [3 Eggs]',
    description: 'Egg, baked beans, potato wedges and toasted bread.',
    price: '340',
  },
  {
    section: 'Egg Specials',
    name: 'Eggs Benedict',
    description: 'Toasted Bun, Bacon topped with 2 Poached Eggs and Hollandaise Sauce',
    price: '400',
  },
  {
    section: 'Egg Specials',
    name: 'English Breakfast',
    description: 'Eggs, crispy bacon, grilled tomatoes, savory chicken sausage, baked beans, sauteed mushrooms and toasted bread.',
    price: '520',
  },
  {
    section: 'Hot Coffee',
    name: 'Espresso',
    description: 'Double shot of espresso.',
    price: '160',
  },
  {
    section: 'Hot Coffee',
    name: 'Americano',
    description: 'Double espresso pulled over hot water.',
    price: '170',
  },
  {
    section: 'Hot Coffee',
    name: 'Cafe Bom Bon Coffee',
    description: 'Double espresso, steamed milk, micro foam and served warm.',
    price: '180',
  },
  {
    section: 'Hot Coffee',
    name: 'Macchiato',
    description: 'Double espresso with a dash of textured milk.',
    price: '180',
  },
  {
    section: 'Hot Coffee',
    name: 'Cortado',
    description: 'Equal parts of double espresso and steamed milk.',
    price: '190',
  },
  {
    section: 'Hot Coffee',
    name: 'Cappuccino',
    description: 'Double espresso steamed milk including a layer of milk foam.',
    price: '190',
  },
  {
    section: 'Hot Coffee',
    name: 'Piccolo Latte',
    description: 'Espresso with steamed milk and foam.',
    price: '190',
  },
  {
    section: 'Hot Coffee',
    name: 'Café Latte',
    description: 'Double espresso, steamed milk, micro foam, served warm.',
    price: '190',
  },
  {
    section: 'Hot Coffee',
    name: 'Flat White',
    description: 'Double espresso steamed milk including a layer of milk foam.',
    price: '200',
  },
  {
    section: 'Hot Coffee',
    name: 'Café Mocha',
    description: 'Double espresso, chocolate, steamed milk.',
    price: '210',
  },
  {
    section: 'Hot Coffee',
    name: 'Spanish Latte',
    description: 'Double espresso, condensed milk, steamed milk.',
    price: '210',
  },
  {
    section: 'Hot Coffee',
    name: 'Peppermint Mocha',
    description: 'Double espresso, chocolate, mint, steamed milk.',
    price: '220',
  },
  {
    section: 'Hot Coffee',
    name: 'Pumpkin Spiced Latte',
    description: 'Double espresso, pumpkin syrup, steamed milk.',
    price: '220',
  },
  {
    section: 'Hot Coffee',
    name: 'Nutellacino',
    description: 'Double espresso, Nutella, steamed milk.',
    price: '240',
  },
  {
    section: 'Hot Coffee',
    name: 'Biscoff Latte [180 Ml]',
    description: 'Double espresso, biscoff, steamed milk.',
    price: '260',
  },
  {
    section: 'Hot Coffee',
    name: 'Rum Barrel Aged Hot Brew',
    description: 'Rum barrel aged beans giving the perfect hint of rum and black coffee together [Non Alcoholic].',
    price: '230',
  },
  {
    section: 'Hot Coffee',
    name: 'Whisky Barrel Hot Brew',
    description: '[Non Alcoholic] Black coffee. Whiskey barrel aged beans brewed to the perfection giving the perfect hint of Irish whiskey and black coffee together.',
    price: '230',
  },
  {
    section: 'Manual Brew',
    name: 'V 60 Hot Brew',
    description: 'A handcrafted filter coffee made using the V 60 pour over method, delivering a clean, aromatic cup with bright acidity and nuanced flavors. Ideal for coffee lovers who enjoy clarity and complexity in every sip.',
    price: '200',
  },
  {
    section: 'Manual Brew',
    name: 'Aeropress Hot Brew',
    description: 'A smooth and full-bodied coffee brewed using the Aeropress method, known for its rich flavor and low acidity. Perfect for those who enjoy a bold, clean cup with a balanced finish.',
    price: '200',
  },
  {
    section: 'Manual Brew',
    name: 'French Press Hot Brew',
    description: 'A robust and full bodied coffee made by steeping coarse ground beans in hot water, then pressing to extract deep and rich flavors. Ideal for those who enjoy a strong, aromatic cup with a slightly textured finish.',
    price: '200',
  },
  {
    section: 'Iced Coffee',
    name: 'Espresso On Rocks',
    description: 'Double espresso pulled over ice cubes.',
    price: '170',
  },
  {
    section: 'Iced Coffee',
    name: 'Iced Americano',
    description: 'Double espresso pulled over ice and cold water.',
    price: '180',
  },
  {
    section: 'Iced Coffee',
    name: 'Iced Bombon',
    description: 'Double espresso topped with condensed milk.',
    price: '190',
  },
  {
    section: 'Iced Coffee',
    name: 'Iced Cortado',
    description: 'Double espresso with equal amount of milk served with ice.',
    price: '190',
  },
  {
    section: 'Iced Coffee',
    name: 'Cold Brew',
    description: 'Prepared by steeping coffee in water for 18 hours.',
    price: '190',
  },
  {
    section: 'Iced Coffee',
    name: 'Iced Latte',
    description: 'Double espresso pulled over ice and milk.',
    price: '200',
  },
  {
    section: 'Iced Coffee',
    name: 'Iced Flat White',
    description: 'Double espresso pulled over ice and milk.',
    price: '200',
  },
  {
    section: 'Iced Coffee',
    name: 'Iced Cappuccino',
    description: 'Double espresso pulled over ice and milk and topped with milk foam.',
    price: '200',
  },
  {
    section: 'Iced Coffee',
    name: 'Vietnamese Cold Brew',
    description: 'Coid brew stirred with condensed.',
    price: '210',
  },
  {
    section: 'Iced Coffee',
    name: 'Caffe Freddo',
    description: 'Double espresso shaken with caramel and ice and poured on chilled milk.',
    price: '220',
  },
  {
    section: 'Iced Coffee',
    name: 'Iced Mocha',
    description: 'Double espresso mixed with chocolate and poured on chilled milk.',
    price: '220',
  },
  {
    section: 'Iced Coffee',
    name: 'Iced Spanish Latte',
    description: 'Double espresso mixed with condensed milk and poured over chilled milk.',
    price: '220',
  },
  {
    section: 'Iced Coffee',
    name: 'Vietnamese Drip',
    description: 'A rich coffee made with sweetened milk using a vietnamese dripper.',
    price: '240',
  },
  {
    section: 'Iced Coffee',
    name: 'Orange Juice Cold Brew',
    description: 'Fresh orange juice topped with cold brew and ice.',
    price: '240',
  },
  {
    section: 'Iced Coffee',
    name: 'Creamy Coconut Latte',
    description: 'Coconut milk, condensed milk and double espresso.',
    price: '240',
  },
  {
    section: 'Iced Coffee',
    name: 'Iced Nutellacino',
    description: 'Double espresso mixed with Nutella and poured over chilled milk.',
    price: '270',
  },
  {
    section: 'Iced Coffee',
    name: 'Rum Barrel Aged Cold Brew',
    description: 'Rum barrel aged beans giving the perfect hint of rum and black coffee together. [Without alcohol].',
    price: '240',
  },
  {
    section: 'Iced Coffee',
    name: 'Whiskey Barrel Aged Cold Brew',
    description: 'Whiskey barrel aged beans giving the perfect hint of Irish whiskey and black coffee together. [Without alcohol].',
    price: '240',
  },
  {
    section: 'Cofftail',
    name: 'Espresso Orange',
    description: 'Double espresso poured over orange juice.',
    price: '200',
  },
  {
    section: 'Cofftail',
    name: 'Espresso Cranberry',
    description: 'Double espresso poured over cranberry juice.',
    price: '200',
  },
  {
    section: 'Cofftail',
    name: 'Orange And Honey',
    description: 'Double shot espresso poured over fresh orange juice with little bit honey.',
    price: '240',
  },
  {
    section: 'Cofftail',
    name: 'Coconut Brew',
    description: 'Cold brew and coconut water blended together.',
    price: '240',
  },
  {
    section: 'Cofftail',
    name: 'Espresso Tonic',
    description: 'Served with tonic water.',
    price: '250',
  },
  {
    section: 'Cofftail',
    name: 'Espresso Ginger Ale',
    description: 'Served with ginger ale.',
    price: '230',
  },
  {
    section: 'Cofftail',
    name: 'Cold Brew Tonic',
    description: 'Cold Brew served with Tonic Water',
    price: '260',
  },
  {
    section: 'Cofftail',
    name: 'Cold Brew Ale',
    description: 'Served with ginger ale.',
    price: '260',
  },
  {
    section: 'Cofftail',
    name: 'Coffee Mojito',
    description: '[Non Alcoholic] Double espresso topped on mojito.',
    price: '250',
  },
  {
    section: 'Cofftail',
    name: 'Virgin Paloma',
    description: 'Coffee mocktail made with tonic water and fruit juice.',
    price: '300',
  },
  {
    section: 'Frappe',
    name: 'Classic Frappe',
    description: 'A smooth and chilled blend of coffee, milk, and ice—simple and refreshing.',
    price: '230',
  },
  {
    section: 'Frappe',
    name: 'The House Of Coffee Special Frappe',
    description: 'A stronger, bolder version of our classic frappé, crafted for serious coffee lovers.',
    price: '230',
  },
  {
    section: 'Frappe',
    name: 'Iced Frappe',
    description: 'A lightly blended cold coffee drink over ice, cool and energizing.',
    price: '240',
  },
  {
    section: 'Frappe',
    name: 'Hazelnut Frappe',
    description: 'Creamy coffee frappé with a nutty twist of hazelnut, perfect for a sweet coffee break.',
    price: '250',
  },
  {
    section: 'Frappe',
    name: 'Vanilla Frappe',
    description: 'A timeless favorite made with creamy vanilla ice cream and milk, blended to smooth perfection. Light, refreshing, and universally loved.',
    price: '250',
  },
  {
    section: 'Frappe',
    name: 'Tiramisu Frappe',
    description: '[veg preparation] A dessert-inspired coffee drink with hints of mascarpone and cocoa—like tiramisu in a glass.',
    price: '250',
  },
  {
    section: 'Frappe',
    name: 'Irish Frappe',
    description: 'Creamy, rich, and smooth with Irish cream flavor (non-alcoholic), blended into a frappé.',
    price: '250',
  },
  {
    section: 'Frappe',
    name: 'Caramel Frappe',
    description: 'Creamy caramel coffee frappé finished with sweet caramel drizzle.',
    price: '250',
  },
  {
    section: 'Frappe',
    name: 'Popcorn Frappe',
    description: 'A playful blend of sweet caramel popcorn flavor and coffee, served icy cold.',
    price: '250',
  },
  {
    section: 'Frappe',
    name: 'Choco Chip Frappe',
    description: 'A chocolate frappé with bits of chocolate chips for a sweet crunch in every sip.',
    price: '250',
  },
  {
    section: 'Frappe',
    name: 'Mocha Frappe',
    description: 'A rich blend of espresso and chocolate with ice and milk—perfectly balanced and smooth.',
    price: '250',
  },
  {
    section: 'Frappe',
    name: 'Oreo Frappe',
    description: 'Coffee blended with Oreo cookie crumbs and cream—cool, crunchy, and indulgent.',
    price: '260',
  },
  {
    section: 'Frappe',
    name: 'Vanilla Mocha Frappe',
    description: 'A creamy combination of mocha and vanilla blended into a chilled coffee treat.',
    price: '270',
  },
  {
    section: 'Frappe',
    name: 'Nutella Frappe',
    description: 'Nutty and chocolaty, this frappé blends Nutella with cold coffee and cream.',
    price: '300',
  },
  {
    section: 'Frappe',
    name: 'Brownie Frappe',
    description: 'Thick, chocolatey frappé loaded with brownie bits for a dessert-worthy drink.',
    price: '300',
  },
  {
    section: 'Mojitos',
    name: 'Virgin Mojito',
    description: '[Non Alcoholic] Classic mint and lime fizz, chilled and refreshing.',
    price: '180',
  },
  {
    section: 'Mojitos',
    name: 'Kiwi Mojito',
    description: '[Non Alcoholic] Fresh kiwi puree adds a tropical zing to this minty mocktail.',
    price: '190',
  },
  {
    section: 'Mojitos',
    name: 'Cucumber Mojito',
    description: '[Non Alcoholic] Light and cooling, cucumber adds a spa like freshness.',
    price: '190',
  },
  {
    section: 'Mojitos',
    name: 'Blueberry Mojito',
    description: '[Non Alcoholic] Sweet and tangy blueberry give this mojito a fruity punch.',
    price: '190',
  },
  {
    section: 'Mojitos',
    name: 'Strawberry Mojito',
    description: '[Non Alcoholic] Juicy strawberry flavour infused in a mint and lime base.',
    price: '190',
  },
  {
    section: 'Mojitos',
    name: 'Passion Fruit Mojito',
    description: '[Non Alcoholic] A tangy mojito with exotic passion fruit flavour.',
    price: '190',
  },
  {
    section: 'Mojitos',
    name: 'Watermelon Mojito',
    description: '[Non Alcoholic] Refreshing watermelon and mint blended into a fizzy delight.',
    price: '190',
  },
  {
    section: 'Shakes',
    name: 'Vanilla Shake',
    description: 'A timeless favourite made with creamy vanilla ice cream and milk, blended to smooth perfection. Light, refreshing and universally loved.',
    price: '200',
  },
  {
    section: 'Shakes',
    name: 'Blueberry Shake',
    description: 'Bursting with fruity flavour, this shake combines sweet blueberry with velvety ice cream for a deliciously tangy treat.',
    price: '200',
  },
  {
    section: 'Shakes',
    name: 'Chocolate Shake',
    description: 'Rich and indulgent, this classic shake features smooth chocolate ice cream blended into a thick, creamy delight.',
    price: '200',
  },
  {
    section: 'Shakes',
    name: 'Oreo Shake',
    description: 'Crushed Oreo cookies blended into vanilla ice cream for a crunchy, creamy cookies and cream shake you crave.',
    price: '220',
  },
  {
    section: 'Shakes',
    name: 'KitKat Shake',
    description: 'A chocolate shake with crispy KitKat chunks swirled into a creamy base crunchy, rich and irresistible.',
    price: '260',
  },
  {
    section: 'Shakes',
    name: 'Snicker Hunger Shake',
    description: 'A filling shake loaded with Snickers chunks, caramel and chocolate ideal when you hungry and craving sweet.',
    price: '260',
  },
  {
    section: 'Shakes',
    name: 'Protein Shake',
    description: 'Energizing and nutritious, this thick blend is packed with protein and ideal for fitness lovers or a healthy snack.',
    price: '270',
  },
  {
    section: 'Shakes',
    name: 'Biscoff Shake',
    description: 'Caramelized Biscoff cookies crushed into a velvety shake, offering warm cinnamon and toffee like flavours.',
    price: '300',
  },
  {
    section: 'Shakes',
    name: 'Nutella Shake',
    description: '[Veg preparation] A creamy blend of Nutella and ice cream, delivering rich hazelnut and chocolate flavour in every sip.',
    price: '300',
  },
  {
    section: 'Shakes',
    name: 'Brownie Shake',
    description: 'Fudgy brownie chunks swirled into a thick chocolate shake perfect for dessert lovers.',
    price: '300',
  },
  {
    section: 'Iced Tea',
    name: 'Lemon Mint Iced Tea',
    description: 'Made with freshly brewed tea giving a less sweet, tangy and refreshing iced tea [no powder is used].',
    price: '180',
  },
  {
    section: 'Iced Tea',
    name: 'Peach Iced Tea',
    description: 'Made with freshly brewed tea giving a less sweet, flavourful and refreshing iced tea [no iced tea powder is used].',
    price: '200',
  },
  {
    section: 'Iced Tea',
    name: 'Lemon And Honey Iced Tea',
    description: '[Veg preparation] Light and soothing iced tea with real honey and a hint of lemon zest naturally sweet and calming.',
    price: '200',
  },
  {
    section: 'Beverages',
    name: 'Masala Chai',
    description: 'Aromatic Indian tea brewed with milk and spices like cardamom, ginger and cinnamon. Comforting and full of flavour.',
    price: '120',
  },
  {
    section: 'Beverages',
    name: 'Fresh Lime Soda',
    description: 'A sparkling and refreshing mix of lime juice, soda.',
    price: '140',
  },
  {
    section: 'Beverages',
    name: 'Mint Nana',
    description: 'A chilled Middle Eastern inspired drink made with fresh mint, lemon and sugar for a bright, cooling finish.',
    price: '190',
  },
  {
    section: 'Beverages',
    name: 'Hot Chocolate',
    description: 'Smooth, rich and warming hot chocolate made from real cocoa and milk, perfect for cozy moments.',
    price: '210',
  },
  {
    section: 'Beverages',
    name: 'Iced Matcha Latte',
    description: 'Earthy and refreshing, this iced latte is made with premium green tea matcha and chilled milk for a modern superfood twist.',
    price: '240',
  },
  {
    section: 'Soups',
    name: 'Vegetable Clear Soup',
    description: 'Thin soup with vegetables, salt and pepper.',
    price: '260',
  },
  {
    section: 'Soups',
    name: 'Chicken Clear Soup',
    description: 'Thin soup with chicken, vegetables, salt and pepper.',
    price: '300',
  },
  {
    section: 'Desserts',
    name: 'Brownie With Vanilla Ice Cream',
    description: 'Warm brownie served with vanilla ice cream.',
    price: '240',
  },
  {
    section: 'Desserts',
    name: 'Muffins',
    description: 'Freshly baked muffins.',
    price: '110',
  },
]

const serviceablePincodes = ['560001', '560002', '560003', '560004', '560005', '560006']

function App() {
  const [page, setPage] = useState('home')
  const [menuItems, setMenuItems] = useState(initialMenuItems)
  const [cart, setCart] = useState([])
  const [name, setName] = useState('')
  const [pincode, setPincode] = useState('')
  const [orderNotes, setOrderNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [newItemName, setNewItemName] = useState('')
  const [newItemDescription, setNewItemDescription] = useState('')
  const [newItemPrice, setNewItemPrice] = useState('')

  const cleanPincode = pincode.trim()
  const isServiceable = useMemo(
    () => cleanPincode.length === 6 && serviceablePincodes.includes(cleanPincode),
    [cleanPincode],
  )

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0),
    [cart],
  )

  const groupedMenuItems = useMemo(
    () =>
      menuItems.reduce((grouped, item) => {
        const section = item.section || 'Menu'
        grouped[section] = grouped[section] || []
        grouped[section].push(item)
        return grouped
      }, {}),
    [menuItems],
  )

  const menuSectionOrder = [
    'Starters',
    'Burgers',
    'Sandwiches',
    'Sourdough Toasts',
    'French Toasts',
    'Salads',
    'Pasta',
    'Super Bowls',
    'Smoothie Bowls',
    'Egg Specials',
    'Hot Coffee',
    'Manual Brew',
    'Iced Coffee',
    'Cofftail',
    'Frappe',
    'Mojitos',
    'Shakes',
    'Iced Tea',
    'Beverages',
    'Soups',
    'Desserts',
  ]

  const menuSectionList = useMemo(
    () => [
      ...menuSectionOrder.filter((section) => groupedMenuItems[section]),
      ...Object.keys(groupedMenuItems).filter((section) => !menuSectionOrder.includes(section)),
    ],
    [groupedMenuItems],
  )

  const menuFilterSections = useMemo(
    () => [
      'Starters',
      'Burgers',
      'Sandwiches',
      'Hot Coffee',
      'Iced Coffee',
      'Frappe',
      'Desserts',
    ].filter((section) => groupedMenuItems[section]),
    [groupedMenuItems],
  )

  const getItemImage = (name) =>
    `https://source.unsplash.com/featured/400x260/?${encodeURIComponent(name)}`

  const sectionId = (section) =>
    section
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '')

  const scrollToSection = (section) => {
    const anchor = document.getElementById(sectionId(section))
    if (anchor) {
      anchor.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const updateCartQuantity = (item, delta) => {
    setCart((current) => {
      const existing = current.find((entry) => entry.name === item.name)
      if (!existing && delta > 0) {
        return [...current, { ...item, quantity: 1 }]
      }
      if (!existing) {
        return current
      }

      const newQuantity = existing.quantity + delta
      if (newQuantity <= 0) {
        return current.filter((entry) => entry.name !== item.name)
      }

      return current.map((entry) =>
        entry.name === item.name ? { ...entry, quantity: newQuantity } : entry,
      )
    })
  }

  const removeFromCart = (nameToRemove) => {
    setCart((current) => current.filter((entry) => entry.name !== nameToRemove))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  const handleAddMenuItem = (event) => {
    event.preventDefault()
    if (!newItemName || !newItemDescription || !newItemPrice) {
      return
    }

    setMenuItems((current) => [
      ...current,
      {
        name: newItemName,
        description: newItemDescription,
        price: newItemPrice.replace(/^₹?\s*/, ''),
      },
    ])
    setNewItemName('')
    setNewItemDescription('')
    setNewItemPrice('')
  }

  const selectedClass = (value) => (page === value ? 'nav-button nav-button--active' : 'nav-button')

  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="brand">House of Coffee</div>
        <div className="nav-links">
          <button className={selectedClass('home')} onClick={() => setPage('home')}>
            Home
          </button>
          <button className={selectedClass('menu')} onClick={() => setPage('menu')}>
            Menu
          </button>
        </div>
      </header>

      <main className="page-content">
        {page === 'home' ? (
          <>
            <section className="hero-section">
              <div className="hero-copy">
                <span className="eyebrow">House of Coffee</span>
                <h1>Light, modern coffeehouse fare for calm mornings.</h1>
                <p>
                  Find bright flavors, thoughtful small plates, and an easy order flow.
                  Switch to the menu page when you are ready to browse and order.
                </p>
                <div className="hero-actions">
                  <button className="primary-button" onClick={() => setPage('menu')}>
                    Explore the menu
                  </button>
                </div>
              </div>
              <div className="hero-panel">
                <div className="panel-tag">Our promise</div>
                <ul className="feature-list">
                  <li>Clean white design</li>
                  <li>Handcrafted coffees</li>
                  <li>Fresh brunch plates</li>
                  <li>Local delivery</li>
                </ul>
              </div>
            </section>

            <section className="section about">
              <div className="section-heading">
                <span>About the coffee house</span>
                <h2>Premium coffee rituals meet modern café comfort.</h2>
              </div>
              <p>
                House of Coffee is a luxury café in central Bengaluru, offering handcrafted coffees,
                refined global bites, and a warm, elevated dining experience.
              </p>
            </section>

            <section className="section split-cards">
              <article className="info-card">
                <h3>Location</h3>
                <p>House of Coffee, Central Bengaluru — a premium city coffee house destination.</p>
              </article>
              <article className="info-card">
                <h3>Hours</h3>
                <p>Daily 8am–8pm</p>
              </article>
              <article className="info-card">
                <h3>Contact</h3>
                <p>+91 98765 43210</p>
              </article>
            </section>
          </>
        ) : (
          <>
            <section className="section menu-intro">
              <div>
                <div className="section-heading">
                  <span>Food</span>
                  <h2>Order your favorites in just a few clicks.</h2>
                </div>
                <p>
                  Browse our full curated menu of coffees, crafted snacks, and global café favorites.
                  Add items to your cart and preview delivery availability before checkout.
                </p>
                <div className="menu-filter-bar">
                  {menuFilterSections.map((section) => (
                    <button
                      key={section}
                      type="button"
                      onClick={() => scrollToSection(section)}
                    >
                      {section}
                    </button>
                  ))}
                </div>
              </div>
              <div className="menu-summary-card">
                <span>Cart</span>
                <strong>{cartCount} items</strong>
                <p>Total ₹{cartTotal}</p>
              </div>
            </section>

            <section className="menu-panel-grid">
              <div className="menu-section">
                <div className="menu-grid">
                  {menuSectionList
                    .map((section) => (
                      <div key={section} className="menu-category" id={sectionId(section)}>
                        <h3>{section}</h3>
                        <div className="menu-category-grid">
                          {groupedMenuItems[section].map((item) => {
                            const cartEntry = cart.find((entry) => entry.name === item.name)
                            const quantity = cartEntry?.quantity || 0
                            return (
                              <article key={item.name} className="menu-card">
                                <img
                                  src={getItemImage(item.name)}
                                  alt={item.name}
                                  className="menu-card-image"
                                />
                                <div>
                                  <h3>{item.name}</h3>
                                  <p>{item.description}</p>
                                </div>
                                <div className="menu-card-footer">
                                  <span>₹{item.price}</span>
                                  <div className="quantity-control">
                                    {quantity > 0 ? (
                                      <>
                                        <button
                                          type="button"
                                          onClick={() => updateCartQuantity(item, -1)}
                                        >
                                          −
                                        </button>
                                        <span>{quantity}</span>
                                        <button
                                          type="button"
                                          onClick={() => updateCartQuantity(item, 1)}
                                        >
                                          +
                                        </button>
                                      </>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() => updateCartQuantity(item, 1)}
                                      >
                                        Add
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </article>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  {Object.keys(groupedMenuItems)
                    .filter((section) => !menuSectionOrder.includes(section))
                    .map((section) => (
                      <div key={section} className="menu-category">
                        <h3>{section}</h3>
                        <div className="menu-category-grid">
                          {groupedMenuItems[section].map((item) => {
                            const cartEntry = cart.find((entry) => entry.name === item.name)
                            const quantity = cartEntry?.quantity || 0
                            return (
                              <article key={item.name} className="menu-card">
                                <img
                                  src={getItemImage(item.name)}
                                  alt={item.name}
                                  className="menu-card-image"
                                />
                                <div>
                                  <h3>{item.name}</h3>
                                  <p>{item.description}</p>
                                </div>
                                <div className="menu-card-footer">
                                  <span>₹{item.price}</span>
                                  <div className="quantity-control">
                                    {quantity > 0 ? (
                                      <>
                                        <button
                                          type="button"
                                          onClick={() => updateCartQuantity(item, -1)}
                                        >
                                          −
                                        </button>
                                        <span>{quantity}</span>
                                        <button
                                          type="button"
                                          onClick={() => updateCartQuantity(item, 1)}
                                        >
                                          +
                                        </button>
                                      </>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() => updateCartQuantity(item, 1)}
                                      >
                                        Add
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </article>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                </div>

                <div className="owner-panel">
                  <h3>Owner menu manager</h3>
                  <p>Add seasonal items directly to the menu so guests can order them instantly.</p>
                  <form onSubmit={handleAddMenuItem} className="owner-form">
                    <label>
                      Item name
                      <input
                        value={newItemName}
                        onChange={(event) => setNewItemName(event.target.value)}
                        placeholder="Rose Latte"
                        required
                      />
                    </label>
                    <label>
                      Description
                      <input
                        value={newItemDescription}
                        onChange={(event) => setNewItemDescription(event.target.value)}
                        placeholder="Creamy rose espresso with cardamom"
                        required
                      />
                    </label>
                    <label>
                      Price (₹)
                      <input
                        value={newItemPrice}
                        onChange={(event) => setNewItemPrice(event.target.value)}
                        placeholder="280"
                        inputMode="numeric"
                        required
                      />
                    </label>
                    <button type="submit" className="owner-add-button">
                      Add item
                    </button>
                  </form>
                </div>
              </div>

              <aside className="cart-panel">
                <div className="section-heading">
                  <span>Your cart</span>
                  <h2>Ready to checkout.</h2>
                </div>
                {cart.length === 0 ? (
                  <p className="cart-empty">Your cart is empty. Add a food item to continue.</p>
                ) : (
                  <div className="cart-list">
                    {cart.map((item) => (
                      <div key={item.name} className="cart-item">
                        <div>
                          <strong>{item.name}</strong>
                          <p>{item.quantity} × ₹{item.price}</p>
                        </div>
                        <div className="cart-controls">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item, -1)}
                          >
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="cart-summary">
                  <div>
                    <span>Items</span>
                    <strong>{cartCount}</strong>
                  </div>
                  <div>
                    <span>Total</span>
                    <strong>₹{cartTotal}</strong>
                  </div>
                </div>
              </aside>
            </section>

            <section className="section order">
              <div className="section-heading">
                <span>Order online</span>
                <h2>Delivery availability by pincode.</h2>
              </div>
              <div className="order-grid">
                <div className="order-copy">
                  <p>
                    Enter your location and we’ll tell you whether delivery is available.
                    We currently serve nearby pincodes in the local area.
                  </p>
                  <ul className="order-benefits">
                    <li>Easy cart checkout</li>
                    <li>Pickup and delivery</li>
                    <li>Custom order notes</li>
                  </ul>
                </div>
                <form className="order-form" onSubmit={handleSubmit}>
                  <label>
                    Your name
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Aanya"
                      required
                    />
                  </label>
                  <label>
                    Delivery pincode
                    <input
                      value={pincode}
                      onChange={(event) => setPincode(event.target.value)}
                      placeholder="560001"
                      maxLength={6}
                      pattern="[0-9]{6}"
                      required
                    />
                  </label>
                  <label>
                    Order notes
                    <textarea
                      value={orderNotes}
                      onChange={(event) => setOrderNotes(event.target.value)}
                      placeholder="Prefer extra crisp toast"
                      rows={4}
                    />
                  </label>
                  <button type="submit">Check availability</button>
                  {submitted && (
                    <div
                      className={
                        isServiceable ? 'order-status success' : 'order-status warning'
                      }
                    >
                      {isServiceable ? (
                        <>
                          <strong>Great news, {name || 'guest'}!</strong>
                          <p>We deliver to {cleanPincode}. Your order is ready to confirm.</p>
                        </>
                      ) : (
                        <>
                          <strong>Sorry, delivery unavailable.</strong>
                          <p>
                            We do not yet deliver to {cleanPincode}. Please visit us at House of Coffee or choose another
                            nearby location.
                          </p>
                        </>
                      )}
                    </div>
                  )}
                </form>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="footer">
        <p>House of Coffee offers calm mornings, refined lunches, and local delivery in select pincodes.</p>
      </footer>
    </div>
  )
}

export default App
