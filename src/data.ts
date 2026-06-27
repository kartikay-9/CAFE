import { Category, GalleryItem, MenuItem, Review } from './types';

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'All Items' },
  { id: 'snacks', name: 'Snacks' },
  { id: 'combos', name: 'Combos' },
  { id: 'soups', name: 'Soups' },
  { id: 'chinese', name: 'Chinese' },
  { id: 'rice_noodles', name: 'Fried Rice & Noodles' },
  { id: 'pasta', name: 'Pasta' },
  { id: 'burgers_sandwiches', name: 'Burgers & Sandwiches' },
  { id: 'maggi', name: 'Maggi' },
  { id: 'beverages', name: 'Drinks & Beverages' },
];

export const MENU_ITEMS: MenuItem[] = [
  // --- Snacks ---
  {
    id: 'crispy-corn',
    name: 'Crispy Corn',
    price: 250,
    description: 'Golden fried sweet corn kernels tossed with zesty wok spices and herbs.',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    categories: ['snacks'],
    isVeg: true,
    badge: { text: 'POPULAR', type: 'popular' }
  },
  {
    id: 'veg-spring-roll',
    name: 'Vegetable Spring Roll',
    price: 150,
    description: 'Crispy thin wrappers stuffed with seasoned crunchy garden vegetables.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    categories: ['snacks'],
    isVeg: true
  },
  {
    id: 'kurkure-spring-roll',
    name: 'Kurkure Spring Roll',
    price: 180,
    description: 'Extra crunchy spiced spring rolls coated in signature crispy crumbs.',
    image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=800&q=80',
    categories: ['snacks'],
    isVeg: true,
    badge: { text: 'CRISPY', type: 'new' }
  },
  {
    id: 'mushroom-duplex',
    name: 'Mushroom Duplex',
    price: 250,
    description: 'Stuffed gourmet mushrooms deep fried to golden perfection with tangy dip.',
    image: 'https://images.unsplash.com/photo-1543826173-70651703c5a4?auto=format&fit=crop&w=800&q=80',
    categories: ['snacks'],
    isVeg: true
  },
  {
    id: 'classic-salted-fries',
    name: 'Classic Salted Fries',
    price: 140,
    description: 'Crispy golden potato fingers lightly sprinkled with sea salt.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
    categories: ['snacks'],
    isVeg: true
  },
  {
    id: 'peri-peri-fries',
    name: 'Peri Peri Fries',
    price: 160,
    description: 'Golden French fries tossed in fiery and tangy African peri-peri seasoning.',
    image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=800&q=80',
    categories: ['snacks'],
    isVeg: true
  },
  {
    id: 'cheesy-fries',
    name: 'Cheesy Fries',
    price: 200,
    description: 'Loaded crispy fries smothered in rich, warm liquid cheese and herbs.',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80',
    categories: ['snacks'],
    isVeg: true,
    badge: { text: 'CHEESY', type: 'popular' }
  },

  // --- Combos ---
  {
    id: 'amul-maggi-peach-tea-combo',
    name: 'Amul Butter Maggi With Peach Iced Tea',
    price: 160,
    description: 'Comfort bowl of rich Amul Butter Maggi paired with refreshing chilled Peach Iced Tea.',
    image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=800&q=80',
    categories: ['combos'],
    isVeg: true,
    badge: { text: 'BEST DEAL', type: 'popular' }
  },

  // --- Soups ---
  {
    id: 'manchow-soup',
    name: 'Manchow Soup',
    price: 150,
    description: 'Spicy Indo-Chinese classic broth with minced veggies and crunchy fried noodles. [Veg preparation]',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
    categories: ['soups'],
    isVeg: true
  },
  {
    id: 'sweet-corn-soup',
    name: 'Sweet Corn Soup',
    price: 150,
    description: 'Creamy and comforting sweet corn broth gently simmered with fresh garden vegetables.',
    image: 'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=800&q=80',
    categories: ['soups'],
    isVeg: true
  },
  {
    id: 'vegetable-soup',
    name: 'Vegetable Soup',
    price: 150,
    description: 'Wholesome clear broth packed with vitamins from freshly harvested farm vegetables.',
    image: 'https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?auto=format&fit=crop&w=800&q=80',
    categories: ['soups'],
    isVeg: true
  },

  // --- Chinese ---
  {
    id: 'chilli-paneer',
    name: 'Chilli Paneer',
    price: 350,
    description: 'Succulent cottage cheese cubes tossed with bell peppers and signature spicy dark soy sauce.',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80',
    categories: ['chinese'],
    isVeg: true,
    badge: { text: 'SIGNATURE', type: 'signature' }
  },
  {
    id: 'vegetable-manchurian',
    name: 'Vegetable Manchurian',
    price: 230,
    description: 'Crispy veggie balls simmered in a rich, flavorful garlic and coriander manchurian gravy.',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
    categories: ['chinese'],
    isVeg: true
  },
  {
    id: 'honey-chilli-potato',
    name: 'Honey Chilli Potato',
    price: 280,
    description: 'Crispy fried potato fingers glazed with sweet honey, roasted sesame, and fiery red chillies.',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80',
    categories: ['chinese'],
    isVeg: true,
    badge: { text: 'MUST TRY', type: 'popular' }
  },
  {
    id: 'chilli-manchurian',
    name: 'Chilli Manchurian',
    price: 300,
    description: 'Spicy fusion bowl combining tangy chilli sauce with authentic Manchurian wok flavors.',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    categories: ['chinese'],
    isVeg: true
  },
  {
    id: 'paneer-manchurian',
    name: 'Paneer Manchurian',
    price: 300,
    description: 'Tender paneer cubes cooked in classic Manchurian sauce with finely chopped wok aromas.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    categories: ['chinese'],
    isVeg: true
  },

  // --- Fried Rice and Noodles ---
  {
    id: 'fried-rice',
    name: 'Fried Rice',
    price: 150,
    description: 'Fragrant long-grain basmati rice stir-fried in a hot wok with finely diced vegetables.',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80',
    categories: ['rice_noodles'],
    isVeg: true
  },
  {
    id: 'chilli-garlic-fried-rice',
    name: 'Chilli Garlic Fried Rice',
    price: 200,
    description: 'Spicy wok fried rice infused with burnt garlic flakes and crushed red chillies.',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
    categories: ['rice_noodles'],
    isVeg: true
  },
  {
    id: 'hakka-fried-rice',
    name: 'Hakka Fried Rice',
    price: 200,
    description: 'Traditional Indo-Chinese Hakka style fried rice tossed with crunchy cabbage and peppers.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    categories: ['rice_noodles'],
    isVeg: true
  },
  {
    id: 'schezwan-fried-rice',
    name: 'Schezwan Fried Rice',
    price: 200,
    description: 'Fiery fried rice tossed in authentic house-made spicy Schezwan pepper sauce.',
    image: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?auto=format&fit=crop&w=800&q=80',
    categories: ['rice_noodles'],
    isVeg: true
  },
  {
    id: 'paneer-fried-rice',
    name: 'Paneer Fried Rice',
    price: 230,
    description: 'Delicious wok fried rice loaded with protein-rich spiced paneer cubes.',
    image: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=800&q=80',
    categories: ['rice_noodles'],
    isVeg: true
  },
  {
    id: 'gluten-free-noodles',
    name: 'Gluten Free Noodles',
    price: 400,
    description: 'Healthy artisan gluten-free noodles wok-tossed with fresh organic vegetables.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    categories: ['rice_noodles'],
    isVeg: true,
    badge: { text: 'GLUTEN FREE', type: 'new' }
  },
  {
    id: 'gluten-free-paneer-noodles',
    name: 'Gluten Free Paneer Noodles',
    price: 450,
    description: 'Premium gluten-free noodles tossed with golden paneer chunks and mild oriental spices.',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
    categories: ['rice_noodles'],
    isVeg: true,
    badge: { text: 'GLUTEN FREE', type: 'new' }
  },
  {
    id: 'street-style-noodles',
    name: 'Street Style Noodles',
    price: 150,
    description: 'Desi Chowmein style spicy noodles tossed with onion, julienne peppers, and tangy sauces.',
    image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=800&q=80',
    categories: ['rice_noodles'],
    isVeg: true
  },
  {
    id: 'chilli-garlic-noodles',
    name: 'Chilli Garlic Noodles',
    price: 200,
    description: 'Zesty stir-fried noodles flavored with roasted garlic bits and spicy red pepper paste.',
    image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=800&q=80',
    categories: ['rice_noodles'],
    isVeg: true
  },
  {
    id: 'hakka-noodles',
    name: 'Hakka Noodles',
    price: 200,
    description: 'Classic non-sticky oriental Hakka noodles tossed on high heat with crisp greens.',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
    categories: ['rice_noodles'],
    isVeg: true
  },
  {
    id: 'schezwan-noodles',
    name: 'Schezwan Noodles',
    price: 200,
    description: 'Hot and spicy noodle bowl tossed in signature bold Schezwan chili paste.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    categories: ['rice_noodles'],
    isVeg: true
  },
  {
    id: 'paneer-noodles',
    name: 'Paneer Noodles',
    price: 230,
    description: 'Wok tossed noodles enriched with soft paneer cubes and crunchy wok veggies.',
    image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=800&q=80',
    categories: ['rice_noodles'],
    isVeg: true
  },

  // --- Pasta ---
  {
    id: 'arrabiata-red-sauce-pasta',
    name: 'Arrabiata Red Sauce Pasta',
    price: 250,
    description: 'Penne pasta tossed in a zesty, garlic-infused spicy Italian tomato marinara sauce.',
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=800&q=80',
    categories: ['pasta'],
    isVeg: true
  },
  {
    id: 'alfredo-white-sauce-pasta',
    name: 'Alfredo White Sauce Pasta',
    price: 250,
    description: 'Creamy artisanal alfredo sauce made with butter, cream, cheese, and Italian herbs.',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80',
    categories: ['pasta'],
    isVeg: true
  },
  {
    id: 'pink-mix-sauce-pasta',
    name: 'Pink Mix Sauce Pasta',
    price: 300,
    description: 'The perfect harmonious blend of tangy red arrabiata and creamy white alfredo sauce.',
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=800&q=80',
    categories: ['pasta'],
    isVeg: true,
    badge: { text: 'POPULAR', type: 'popular' }
  },
  {
    id: 'gf-arrabiata-red-pasta',
    name: 'Gluten Free Arrabiata Red Sauce Pasta',
    price: 490,
    description: 'Artisanal gluten-free penne cooked al dente in spicy Italian tomato herbs.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    categories: ['pasta'],
    isVeg: true,
    badge: { text: 'GLUTEN FREE', type: 'new' }
  },
  {
    id: 'gf-alfredo-white-pasta',
    name: 'Gluten Free Alfredo White Sauce Pasta',
    price: 490,
    description: 'Rich, velvety gluten-free pasta smothered in parmesan cheese and fresh cream.',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80',
    categories: ['pasta'],
    isVeg: true,
    badge: { text: 'GLUTEN FREE', type: 'new' }
  },
  {
    id: 'gf-pink-mix-pasta',
    name: 'Gluten Free Pink Mix Sauce Pasta',
    price: 490,
    description: 'Gourmet gluten-free pasta in signature blush pink tomato-cream reduction.',
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=800&q=80',
    categories: ['pasta'],
    isVeg: true,
    badge: { text: 'GLUTEN FREE', type: 'new' }
  },
  {
    id: 'gf-macaroni',
    name: 'Gluten Free Macaroni',
    price: 400,
    description: 'Comforting gluten-free macaroni elbow pasta baked with creamy cheese and herbs.',
    image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=800&q=80',
    categories: ['pasta'],
    isVeg: true
  },

  // --- Burgers and Sandwiches ---
  {
    id: 'aloo-tikki-burger',
    name: 'Aloo Tikki Burger',
    price: 60,
    description: 'Crispy spiced potato patty served in a toasted bun with fresh onion and tangy mayo.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    categories: ['burgers_sandwiches'],
    isVeg: true
  },
  {
    id: 'vegetable-tikki-burger',
    name: 'Vegetable Tikki Burger',
    price: 70,
    description: 'Crunchy mixed vegetable patty layered with crisp lettuce, tomato, and creamy dressing.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    categories: ['burgers_sandwiches'],
    isVeg: true
  },
  {
    id: 'street-style-burger',
    name: 'Street Style Burger',
    price: 80,
    description: 'Nostalgic Indian street-style burger butter-toasted on a tawa with spicy green chutney.',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
    categories: ['burgers_sandwiches'],
    isVeg: true
  },
  {
    id: 'cheese-burst-burger',
    name: 'Cheese Burst Burger',
    price: 140,
    description: 'Crispy patty stuffed with oozing molten cheese, topped with extra cheese slice.',
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=800&q=80',
    categories: ['burgers_sandwiches'],
    isVeg: true,
    badge: { text: 'CHEESE BURST', type: 'popular' }
  },
  {
    id: 'paneer-maharaja-burger',
    name: 'Paneer Maharaja Burger',
    price: 160,
    description: 'Royal double-decker burger featuring thick spiced paneer patty and chipotle mayo.',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
    categories: ['burgers_sandwiches'],
    isVeg: true,
    badge: { text: 'SIGNATURE', type: 'signature' }
  },
  {
    id: 'vegetable-club-sandwich',
    name: 'Vegetable Club Sandwich',
    price: 130,
    description: 'Triple-decker toasted sandwich packed with coleslaw, cucumber, tomato, and cheese.',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
    categories: ['burgers_sandwiches'],
    isVeg: true
  },
  {
    id: 'paneer-sandwich',
    name: 'Paneer Sandwich',
    price: 160,
    description: 'Grilled jumbo sandwich stuffed with tandoori spiced paneer chunks and peppers.',
    image: 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&w=800&q=80',
    categories: ['burgers_sandwiches'],
    isVeg: true
  },

  // --- Maggi ---
  {
    id: 'amul-butter-maggi',
    name: 'Amul Butter Maggi',
    price: 80,
    description: 'Nostalgic Maggi noodles tossed with generous dollops of authentic Amul Butter.',
    image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=800&q=80',
    categories: ['maggi'],
    isVeg: true
  },
  {
    id: 'vegetable-maggi',
    name: 'Vegetable Maggi',
    price: 120,
    description: 'Comforting noodle bowl loaded with sweet corn, carrots, peas, and wok aromas.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    categories: ['maggi'],
    isVeg: true
  },

  // --- Drinks (Beverages) ---
  {
    id: 'classic-cold-coffee',
    name: 'Classic Cold Coffee',
    price: 120,
    description: 'Smooth and refreshing blend of rich espresso, chilled milk, and light sweetness.',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
    categories: ['beverages'],
    isVeg: true
  },
  {
    id: 'chocolate-cold-coffee',
    name: 'Chocolate Cold Coffee',
    price: 140,
    description: 'Barista cold coffee blended with decadent chocolate syrup and cocoa dust.',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
    categories: ['beverages'],
    isVeg: true,
    badge: { text: "BARISTA'S CHOICE", type: 'barista' }
  },
  {
    id: 'iced-americano',
    name: 'Iced Americano',
    price: 120,
    description: 'Bold double shot of freshly extracted espresso poured over crystal ice and water.',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
    categories: ['beverages'],
    isVeg: true
  },
  {
    id: 'virgin-mojito',
    name: 'Virgin Mojito',
    price: 140,
    description: 'Classic zesty cooler muddled with fresh mint leaves, lime wedges, and sparkling soda. [Non alcoholic]',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    categories: ['beverages'],
    isVeg: true
  },
  {
    id: 'watermelon-mojito',
    name: 'Watermelon Mojito',
    price: 150,
    description: 'Refreshing summer mocktail infused with sweet watermelon juice and mint. [Non alcoholic]',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    categories: ['beverages'],
    isVeg: true
  },
  {
    id: 'green-apple-mojito',
    name: 'Green Apple Mojito',
    price: 150,
    description: 'Tangy and crisp green apple mocktail topped with fizz and crushed ice. [Non alcoholic]',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=800&q=80',
    categories: ['beverages'],
    isVeg: true
  },
  {
    id: 'chocolate-shake',
    name: 'Chocolate Shake',
    price: 160,
    description: 'Thick and creamy milkshake crafted with premium chocolate ice cream and fudge.',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    categories: ['beverages'],
    isVeg: true
  },
  {
    id: 'strawberry-shake',
    name: 'Strawberry Shake',
    price: 160,
    description: 'Velvety pink strawberry milkshake topped with berry swirls.',
    image: 'https://images.unsplash.com/photo-1579954115563-e72bf1381629?auto=format&fit=crop&w=800&q=80',
    categories: ['beverages'],
    isVeg: true
  },
  {
    id: 'tea',
    name: 'Tea',
    price: 40,
    description: 'Traditional comforting hot Indian masala chai brewed with aromatic milk and spices.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    categories: ['beverages'],
    isVeg: true
  },
  {
    id: 'hot-coffee',
    name: 'Hot Coffee',
    price: 70,
    description: 'Warm frothy cappuccino brewed with signature café roast beans.',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
    categories: ['beverages'],
    isVeg: true
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Ananya Sharma',
    avatar: 'A',
    avatarBg: 'bg-amber-100 text-amber-800',
    role: 'Google Reviewer',
    comment: 'Absolutely loved the vibe here! The Pink Sauce Pasta was phenomenal and the interior is just perfect for photos.',
    rating: 5
  },
  {
    id: 'rev-2',
    name: 'Rohan Gupta',
    avatar: 'R',
    avatarBg: 'bg-emerald-100 text-emerald-800',
    role: 'Local Guide',
    comment: 'The most aesthetic cafe in the city. The Maharaja Burger is a must-try. Authentic taste and great service.',
    rating: 5
  },
  {
    id: 'rev-3',
    name: 'Meera Jain',
    avatar: 'M',
    avatarBg: 'bg-orange-100 text-orange-800',
    role: 'Food Enthusiast',
    comment: 'A true premium experience. From the lighting to the plating, everything feels artisanal and crafted with care.',
    rating: 5
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUmwuSefwI_V7HNpVIFHmp6UTQFgdrlUCZKZGX_lDTRovwigHo1gsvQoh1bJRuILLwIVSgsHbYKWvzHst9wqszp8MQBMYEVgZxK4F9dlgGCU-3K6VmFxWXoBsPZpEyUNIa_Ufx3uZnR-czEYsKrrZCMvnYz4mqmx-OW0UcrhNJJ4uLVFS0e_aUeKWO0VGsx1PUbgXBCpAXbtnmq75DdW-koRxDonN13iNxgLCYiPdgPniL3m6IOzMQsRrHICSrMsPX-29J9oEwCA',
    alt: 'Wide angle shot of the Snackyaard cafe interior',
    aspect: 'wide'
  },
  {
    id: 'gal-2',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8i3yVoz4K-flyQJSm7u651ur1LLYDvugh7T8-1h-9ZhHaSCDWfp3Z09vLeC8KqcprkooPE3GuYTFSqNslQwVNNHhwhnzJMq-_AeXkZ1J1A6eFy9Ybbt-7ic1LJpaY3A11FuyiiYDzXZmb0l-H-wn7BNrH-DMNeKDDSZKQVNlVcKptcLAnbNL8SKKQxSvSQVdb-uLCqf73DOy1Crqik1vCHNej3ZIivcQTl9pA8vxvWm_DAN5FZokFllEpdFrM7IxuAxLhkOQnFg',
    alt: 'Gourmet noodles plating art',
    aspect: 'video'
  },
  {
    id: 'gal-3',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDo63QnhZSrT4IVVgqPtFwTUIOVcJ79VoyJP9B_Xj1rcrA4LCFjivWQEkEGMXO9ouID6DbsApyZOGaMOKBlXBmrAvAjsHDqWvR1rwKRkxW-m7kcZQ1PlvYAcFxsOfD9xo8nwyVpp9lG2naHyZZ-0mKamryiN-kjsETdO52G4otuwZruG4xk5HMa8lcxUv5ZE01WqvelLxFG5ZlcIg5hAlUb70g6w_Pu90WlLWaNVgMiSoaM9il70nxAPK8aEJRE16dSGyJtvCDMfw',
    alt: 'Barista crafting latte art',
    aspect: 'portrait'
  },
  {
    id: 'gal-4',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPAQMrLvo5rPY24yXRn2odQJLAmPllA20HVvioeBjpx8zr1aIMJNF22UalPrlW4dbRKUnWTWWXbbsi7bMxseZXlLOsyp8G4rAxbGoU9xd0xjNFUpcBxcMzIQkIBx2CqDuiDCnw22nKKK3ifBgii75hS0TuvwS6vLgciacXgnJbMQxGcUyn_t0l4YbhnsBHwS4Z-D-gYPT9vQj_Uw1S_eC8XOVnP5T_awOmV2h902BNuiWrf-YvDrw_Gii68N6LNoZFUWtG7i5eKQ',
    alt: 'Friends sharing snack platters overhead view',
    aspect: 'square'
  },
  {
    id: 'gal-5',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAd3DxVSesQOEMjdEl8oqHG8eOt3HJm6KFNYu91eo3oeYjOncm0Nn8HDTPrdebAEEZKbM_5syIbqfvaaO_6F8e8cuT09ndk5an_XI9roRXo6NRJLupgW3PYjjMeHkSzFFiNhQUZf_LAYHA05_Z4i78BzmRf4OYc_G-p19c-WXo7ip83BKU1gjhf8K1orqqGEFQcMeydork0Dl6noV6B9QART4-86pJtwQoiG14XU4gOi622qmtilw-I0oHHnzP5chc-G8kV0MJNiQ',
    alt: 'Unique rattan pendant lighting fixtures detail',
    aspect: 'square'
  }
];

export const CAFE_INFO = {
  name: 'Snackyaard',
  tagline: 'Where Every Craving Meets Comfort',
  story: "Snackyaard is more than just a café; it's a lifestyle destination where culinary artistry meets architectural elegance. We've created a space that balances warm minimalism with premium comfort, offering a sanctuary for those who appreciate both exceptional food and aesthetic beauty.",
  address: 'Shop No. 6, Club Market, Model Town, Ambala, Haryana 134003',
  phone: '+91 93509 91531',
  hours: 'Open Daily | 10:00 AM – 12:00 Midnight',
  established: '2024',
  rating: '5.0'
};
