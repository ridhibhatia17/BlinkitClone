const mongoose = require('mongoose');
const Product = require('./models/Product');
const DeliveryPartner = require('./models/DeliveryPartner');

// Connect to MongoDB
mongoose.connect('mongodb+srv://Ridhi:Yash2106@cluster0.iyssd.mongodb.net/blinkit?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('MongoDB connected for seeding'))
  .catch(err => console.log('MongoDB connection error:', err));

const sampleProducts = [
  // Original products
  {
    name: 'Fresh Milk',
    description: 'Fresh whole milk - 1 liter',
    price: 60,
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1pbGt8ZW58MHx8MHx8fDA%3D',
    category: 'Dairy',
    inStock: true,
    quantity: 50
  },
  {
    name: 'Brown Bread',
    description: 'Whole wheat brown bread',
    price: 40,
    image: 'https://images.unsplash.com/photo-1611824431626-300e118a94fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnJvd24lMjBicmVhZHxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Bakery',
    inStock: true,
    quantity: 30
  },
  {
    name: 'Bananas',
    description: 'Fresh bananas - 1 dozen',
    price: 50,
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300',
    category: 'Fruits',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Eggs',
    description: 'Farm fresh eggs - 12 pieces',
    price: 80,
    image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300',
    category: 'Dairy',
    inStock: true,
    quantity: 40
  },
  {
    name: 'Tomatoes',
    description: 'Fresh red tomatoes - 1 kg',
    price: 45,
    image: 'https://images.unsplash.com/photo-1524593166156-312f362cada0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Vegetables',
    inStock: true,
    quantity: 60
  },
  {
    name: 'Potatoes',
    description: 'Fresh potatoes - 1 kg',
    price: 30,
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300',
    category: 'Vegetables',
    inStock: true,
    quantity: 80
  },
  {
    name: 'Onions',
    description: 'Fresh red onions - 1 kg',
    price: 35,
    image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=300',
    category: 'Vegetables',
    inStock: true,
    quantity: 70
  },
  {
    name: 'Apples',
    description: 'Fresh red apples - 1 kg',
    price: 120,
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300',
    category: 'Fruits',
    inStock: true,
    quantity: 45
  },
  {
    name: 'Rice',
    description: 'Basmati rice - 1 kg',
    price: 90,
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmljZXxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Groceries',
    inStock: true,
    quantity: 25
  },
  {
    name: 'Chicken',
    description: 'Fresh chicken - 1 kg',
    price: 200,
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300',
    category: 'Meat',
    inStock: true,
    quantity: 20
  },

  // New categories with 5-6 products each

  // Stationary
  {
    name: 'Notebook',
    description: 'Spiral notebook - 200 pages',
    price: 50,
    image: 'https://images.unsplash.com/photo-1501618669935-18b6ecb13d6d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bm90ZWJvb2t8ZW58MHx8MHx8fDA%3D',
    category: 'Stationary',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Pen Set',
    description: 'Ballpoint pens - pack of 5',
    price: 30,
    image: 'https://images.unsplash.com/photo-1719570768095-f0f5ca7a2900?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Stationary',
    inStock: true,
    quantity: 150
  },
  {
    name: 'Pencils',
    description: 'HB pencils - pack of 12',
    price: 40,
    image: 'https://media.istockphoto.com/id/1266799716/photo/few-different-colored-wood-pencil-crayons-placed-beside-one-another-on-white-paper-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=QFPucZWYBCaaZ1hwNP-CSBoP_kGrefr5k1tKnu0yOaY=',
    category: 'Stationary',
    inStock: true,
    quantity: 120
  },
  {
    name: 'Eraser',
    description: 'White eraser - pack of 3',
    price: 20,
    image: 'https://images.unsplash.com/photo-1667532447990-51c6704ef358?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZXJhc2VyfGVufDB8fDB8fHww',
    category: 'Stationary',
    inStock: true,
    quantity: 200
  },
  {
    name: 'Sharpener',
    description: 'Metal sharpener',
    price: 15,
    image: 'https://images.unsplash.com/photo-1750502178383-f505b08ca29c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c2hhcnBlbmVyfGVufDB8fDB8fHww',
    category: 'Stationary',
    inStock: true,
    quantity: 180
  },
  {
    name: 'Ruler',
    description: 'Steel ruler - 30cm',
    price: 25,
    image: 'https://images.unsplash.com/photo-1590019012497-b44f1aaa40d3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cnVsZXJ8ZW58MHx8MHx8fDA%3D',
    category: 'Stationary',
    inStock: true,
    quantity: 140
  },

  // Dairy Breads and Eggs
  {
    name: 'Butter',
    description: 'Salted butter - 500g',
    price: 150,
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnV0dGVyfGVufDB8fDB8fHww',
    category: 'Dairy Breads and Eggs',
    inStock: true,
    quantity: 80
  },
  {
    name: 'Cheese',
    description: 'Cheddar cheese - 200g',
    price: 100,
    image: 'https://images.unsplash.com/photo-1683314573422-649a3c6ad784?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2hlZGRhciUyMGNoZWVzZXxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Dairy Breads and Eggs',
    inStock: true,
    quantity: 60
  },
  {
    name: 'White Bread',
    description: 'Sliced white bread',
    price: 35,
    image: 'https://images.unsplash.com/photo-1592029780368-c1fff15bcfd5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2hpdGUlMjBicmVhZHxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Dairy Breads and Eggs',
    inStock: true,
    quantity: 90
  },
  {
    name: 'Boiled Eggs',
    description: 'Boiled eggs - pack of 6',
    price: 60,
    image: 'https://images.unsplash.com/photo-1606636661147-51df1c246ccf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Ym9pbGVkJTIwZWdnc3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Dairy Breads and Eggs',
    inStock: true,
    quantity: 70
  },
  {
    name: 'Yogurt',
    description: 'Plain yogurt - 500g',
    price: 50,
    image: 'https://images.unsplash.com/photo-1562114808-b4b33cf60f4f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8eW9ndXJ0fGVufDB8fDB8fHww',
    category: 'Dairy Breads and Eggs',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Croissant',
    description: 'Butter croissant - pack of 4',
    price: 80,
    image: 'https://images.unsplash.com/photo-1599940778173-e276d4acb2bb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y3JvaXNzYW50fGVufDB8fDB8fHww',
    category: 'Dairy Breads and Eggs',
    inStock: true,
    quantity: 50
  },

  // Cold Drinks and Juices
  {
    name: 'Coca Cola',
    description: 'Carbonated drink - 2L',
    price: 80,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29jYSUyMGNvbGF8ZW58MHx8MHx8fDA%3D',
    category: 'Cold Drinks and Juices',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Orange Juice',
    description: 'Fresh orange juice - 1L',
    price: 120,
    image: 'https://images.unsplash.com/photo-1599360889420-da1afaba9edc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG9yYW5nZSUyMGp1aWNlfGVufDB8fDB8fHww',
    category: 'Cold Drinks and Juices',
    inStock: true,
    quantity: 80
  },
  {
    name: 'Sprite',
    description: 'Lemon-lime drink - 2L',
    price: 80,
    image: 'https://images.unsplash.com/photo-1680404005217-a441afdefe83?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3ByaXRlfGVufDB8fDB8fHww',
    category: 'Cold Drinks and Juices',
    inStock: true,
    quantity: 90
  },
  {
    name: 'Apple Juice',
    description: 'Apple juice - 1L',
    price: 100,
    image: 'https://images.unsplash.com/photo-1626120032630-b51c96a544f5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YXBwbGUlMjBqdWljZXxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Cold Drinks and Juices',
    inStock: true,
    quantity: 70
  },
  {
    name: 'Fanta',
    description: 'Orange soda - 2L',
    price: 80,
    image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZmFudGF8ZW58MHx8MHx8fDA%3D',
    category: 'Cold Drinks and Juices',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Mango Juice',
    description: 'Mango juice - 1L',
    price: 110,
    image: 'https://images.unsplash.com/photo-1558535011-10beca29c7e7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1hbmdvJTIwanVpY2V8ZW58MHx8MHx8fDA%3D',
    category: 'Cold Drinks and Juices',
    inStock: true,
    quantity: 60
  },

  // Snacks and Munchies
  {
    name: 'Potato Chips',
    description: 'Salted potato chips - 100g',
    price: 20,
    image: 'https://plus.unsplash.com/premium_photo-1672753747124-2bd4da9931fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cG90YXRvJTIwY2hpcHN8ZW58MHx8MHx8fDA%3D',
    category: 'Snacks and Munchies',
    inStock: true,
    quantity: 200
  },
  {
    name: 'Popcorn',
    description: 'Microwave popcorn - cheese flavor',
    price: 50,
    image: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cG9wY29ybnxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Snacks and Munchies',
    inStock: true,
    quantity: 150
  },
  {
    name: 'Nuts Mix',
    description: 'Mixed nuts - 200g',
    price: 150,
    image: 'https://plus.unsplash.com/premium_photo-1725384940631-9f69032fb663?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Snacks and Munchies',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Pretzels',
    description: 'Salted pretzels - 150g',
    price: 40,
    image: 'https://images.unsplash.com/photo-1583189774117-0d355da61fac?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJldHplbHN8ZW58MHx8MHx8fDA%3D',
    category: 'Snacks and Munchies',
    inStock: true,
    quantity: 120
  },
  {
    name: 'Cheese Balls',
    description: 'Cheese flavored balls - 100g',
    price: 30,
    image: 'https://media.istockphoto.com/id/2169681993/photo/closeup-of-cheeseballs-a-healthy-hot-favorite-snack-with-indian-kids.webp?a=1&b=1&s=612x612&w=0&k=20&c=KYsT5Ic4bE6NXngXaPsucpwyrED_lDGK7T8DWa2m35Y=',
    category: 'Snacks and Munchies',
    inStock: true,
    quantity: 180
  },
  {
    name: 'Trail Mix',
    description: 'Fruit and nut trail mix - 200g',
    price: 120,
    image: 'https://plus.unsplash.com/premium_photo-1668677227454-213252229b73?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Snacks and Munchies',
    inStock: true,
    quantity: 90
  },

  // Breakfast and Instant Food
  {
    name: 'Oats',
    description: 'Quick oats - 500g',
    price: 100,
    image: 'https://plus.unsplash.com/premium_photo-1675237626149-fce9de683a7a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8b2F0c3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Breakfast and Instant Food',
    inStock: true,
    quantity: 80
  },
  {
    name: 'Cornflakes',
    description: 'Cornflakes cereal - 500g',
    price: 150,
    image: 'https://images.unsplash.com/photo-1714686650962-c5c4d33213b8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29ybmZsYWtlc3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Breakfast and Instant Food',
    inStock: true,
    quantity: 70
  },
  {
    name: 'Instant Noodles',
    description: 'Instant noodles - pack of 5',
    price: 100,
    image: 'https://images.unsplash.com/photo-1641736495436-921e490112e6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aW5zdGFudCUyMG5vb2RsZXN8ZW58MHx8MHx8fDA%3D',
    category: 'Breakfast and Instant Food',
    inStock: true,
    quantity: 120
  },
  {
    name: 'Pancake Mix',
    description: 'Pancake mix - 500g',
    price: 200,
    image: 'https://images.unsplash.com/photo-1707222634766-f4dca58eb8b5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFuY2FrZSUyMG1peHxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Breakfast and Instant Food',
    inStock: true,
    quantity: 50
  },
  {
    name: 'Muesli',
    description: 'Fruit muesli - 400g',
    price: 180,
    image: 'https://plus.unsplash.com/premium_photo-1674347952004-0174ea77b98c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bXVlc2xpfGVufDB8fDB8fHww',
    category: 'Breakfast and Instant Food',
    inStock: true,
    quantity: 60
  },
  {
    name: 'Instant Soup',
    description: 'Tomato soup mix - pack of 4',
    price: 80,
    image: 'https://images.unsplash.com/photo-1665594051407-7385d281ad76?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aW5zdGFudCUyMHNvdXB8ZW58MHx8MHx8fDA%3D',
    category: 'Breakfast and Instant Food',
    inStock: true,
    quantity: 100
  },

  // Sweet Tooth
  {
    name: 'Chocolate Bar',
    description: 'Dark chocolate - 100g',
    price: 50,
    image: 'https://plus.unsplash.com/premium_photo-1670426501227-450cb0d92a16?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGFyayUyMGNob2NvbGF0ZXxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Sweet Tooth',
    inStock: true,
    quantity: 150
  },
  {
    name: 'Gummy Bears',
    description: 'Gummy bears - 200g',
    price: 80,
    image: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3VtbXklMjBiZWFyc3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Sweet Tooth',
    inStock: true,
    quantity: 120
  },
  {
    name: 'Lollipop',
    description: 'Assorted lollipops - pack of 10',
    price: 40,
    image: 'https://images.unsplash.com/photo-1598188080888-42dfffa02287?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bG9sbGlwb3B8ZW58MHx8MHx8fDA%3D',
    category: 'Sweet Tooth',
    inStock: true,
    quantity: 200
  },
  {
    name: 'Toffee',
    description: 'Butter toffee - 150g',
    price: 60,
    image: 'https://media.istockphoto.com/id/1126939201/photo/fresh-caramel-fudge-candies-on-a-plate-wooden-background-copy-space.webp?a=1&b=1&s=612x612&w=0&k=20&c=eYpdliG8-VzJcLEGFbNW38lfOAmJsqfPPe05iigxFuQ=',
    category: 'Sweet Tooth',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Marshmallows',
    description: 'Mini marshmallows - 200g',
    price: 70,
    image: 'https://plus.unsplash.com/premium_photo-1663839539482-001199704e08?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bWFyc2htYWxsb3dzfGVufDB8fDB8fHww',
    category: 'Sweet Tooth',
    inStock: true,
    quantity: 90
  },
  {
    name: 'Candy Canes',
    description: 'Peppermint candy canes - pack of 12',
    price: 100,
    image: 'https://images.unsplash.com/photo-1649432975088-7fe604351b30?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8UGVwcGVybWludCUyMGNhbmR5JTIwY2FuZXN8ZW58MHx8MHx8fDA%3D',
    category: 'Sweet Tooth',
    inStock: true,
    quantity: 80
  },

  // Bakery and Biscuits
  {
    name: 'Cookies',
    description: 'Chocolate chip cookies - pack of 10',
    price: 100,
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300',
    category: 'Bakery and Biscuits',
    inStock: true,
    quantity: 80
  },
  {
    name: 'Biscuits',
    description: 'Digestive biscuits - 400g',
    price: 80,
    image: 'https://media.istockphoto.com/id/1842279217/photo/digestive-biscuit-isolated-on-white-biscuit-cookie.webp?a=1&b=1&s=612x612&w=0&k=20&c=rz8HuoaVrKEi1SEGwAqBoRKQ1KJ7tN-ZgXhKHm6X5ok=',
    category: 'Bakery and Biscuits',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Muffins',
    description: 'Blueberry muffins - pack of 6',
    price: 150,
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Qmx1ZWJlcnJ5JTIwbXVmZmluc3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Bakery and Biscuits',
    inStock: true,
    quantity: 60
  },
  {
    name: 'Cream Biscuits',
    description: 'Cream filled biscuits - pack of 12',
    price: 60,
    image: 'https://images.unsplash.com/photo-1742524226597-88c1488ce708?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Q3JlYW0lMjBmaWxsZWQlMjBiaXNjdWl0c3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Bakery and Biscuits',
    inStock: true,
    quantity: 120
  },
  {
    name: 'Donuts',
    description: 'Glazed donuts - pack of 6',
    price: 200,
    image: 'https://images.unsplash.com/photo-1709384357781-ec0af82bcd43?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8R2xhemVkJTIwZG9udXRzfGVufDB8fDB8fHww',
    category: 'Bakery and Biscuits',
    inStock: true,
    quantity: 50
  },
  {
    name: 'Rusks',
    description: 'Toasted rusk - 300g',
    price: 50,
    image: 'https://images.unsplash.com/photo-1684081856180-d1ec0662cd0f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cnVza3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Bakery and Biscuits',
    inStock: true,
    quantity: 90
  },

  // Tea, Coffee and Health Drink
  {
    name: 'Green Tea',
    description: 'Green tea bags - pack of 25',
    price: 100,
    image: 'https://plus.unsplash.com/premium_photo-1736549321075-2dfc8aa4e57c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8R3JlZW4lMjB0ZWElMjBiYWdzfGVufDB8fDB8fHww',
    category: 'Tea, Coffee and Health Drink',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Instant Coffee',
    description: 'Instant coffee - 100g',
    price: 150,
    image: 'https://images.unsplash.com/photo-1674902754224-01b3d14b7aa7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fEluc3RhbnQlMjBjb2ZmZWV8ZW58MHx8MHx8fDA%3D',
    category: 'Tea, Coffee and Health Drink',
    inStock: true,
    quantity: 80
  },
  {
    name: 'Protein Shake',
    description: 'Chocolate protein shake - 500g',
    price: 500,
    image: 'https://images.unsplash.com/photo-1675897275724-202ce4be4f23?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2hvY29sYXRlJTIwcHJvdGVpbiUyMHNoYWtlfGVufDB8fDB8fHww',
    category: 'Tea, Coffee and Health Drink',
    inStock: true,
    quantity: 50
  },
  {
    name: 'Black Tea',
    description: 'Black tea - 250g',
    price: 200,
    image: 'https://images.unsplash.com/photo-1617191880520-c6a69e04fa75?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QmxhY2slMjB0ZWF8ZW58MHx8MHx8fDA%3D',
    category: 'Tea, Coffee and Health Drink',
    inStock: true,
    quantity: 70
  },
  {
    name: 'Herbal Tea',
    description: 'Herbal tea bags - pack of 20',
    price: 120,
    image: 'https://images.unsplash.com/photo-1504382103100-db7e92322d39?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SGVyYmFsJTIwVGVhfGVufDB8fDB8fHww',
    category: 'Tea, Coffee and Health Drink',
    inStock: true,
    quantity: 90
  },
  {
    name: 'Energy Drink',
    description: 'Energy drink - 250ml',
    price: 80,
    image: 'https://images.unsplash.com/photo-1613218222876-954978a4404e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8RW5lcmd5JTIwZHJpbmt8ZW58MHx8MHx8fDA%3D',
    category: 'Tea, Coffee and Health Drink',
    inStock: true,
    quantity: 120
  },

  // Atta, Rice and Dal
  {
    name: 'Wheat Flour',
    description: 'Atta - 5kg',
    price: 200,
    image: 'https://images.unsplash.com/photo-1627735483792-233bf632619b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8V2hlYXQlMjBGbG91cnxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Atta, Rice and Dal',
    inStock: true,
    quantity: 50
  },
  {
    name: 'Basmati Rice',
    description: 'Basmati rice - 5kg',
    price: 400,
    image: 'https://images.unsplash.com/photo-1723475158232-819e29803f4d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fEJhc21hdGklMjBSaWNlfGVufDB8fDB8fHww',
    category: 'Atta, Rice and Dal',
    inStock: true,
    quantity: 40
  },
  {
    name: 'Toor Dal',
    description: 'Toor dal - 1kg',
    price: 150,
    image: 'https://images.unsplash.com/photo-1612869538502-b5baa439abd7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8VG9vciUyMGRhbHxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Atta, Rice and Dal',
    inStock: true,
    quantity: 60
  },
  {
    name: 'Moong Dal',
    description: 'Moong dal - 1kg',
    price: 120,
    image: 'https://plus.unsplash.com/premium_photo-1674025751520-01102eca6352?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TW9vbmclMjBEYWx8ZW58MHx8MHx8fDA%3D',
    category: 'Atta, Rice and Dal',
    inStock: true,
    quantity: 70
  },
  {
    name: 'Brown Rice',
    description: 'Brown rice - 5kg',
    price: 350,
    image: 'https://media.istockphoto.com/id/494559942/photo/brown-rice.webp?a=1&b=1&s=612x612&w=0&k=20&c=HxFjCngYkKK7b-6PtwuOEZmxg7W4UlaihlZnMscO2ow=',
    category: 'Atta, Rice and Dal',
    inStock: true,
    quantity: 50
  },
  {
    name: 'Chana Dal',
    description: 'Chana dal - 1kg',
    price: 100,
    image: 'https://plus.unsplash.com/premium_photo-1674025748666-9ac6c8a7ab3d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Q2hhbmElMjBkYWx8ZW58MHx8MHx8fDA%3D',
    category: 'Atta, Rice and Dal',
    inStock: true,
    quantity: 80
  },

  // Masala, Oil and More
  {
    name: 'Turmeric Powder',
    description: 'Turmeric powder - 200g',
    price: 50,
    image: 'https://images.unsplash.com/photo-1702041295331-840d4d9aa7c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VHVybWVyaWMlMjBwb3dkZXJ8ZW58MHx8MHx8fDA%3D',
    category: 'Masala, Oil and More',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Cooking Oil',
    description: 'Sunflower oil - 1L',
    price: 150,
    image: 'https://images.unsplash.com/photo-1662058595162-10e024b1a907?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U3VuZmxvd2VyJTIwb2lsfGVufDB8fDB8fHww',
    category: 'Masala, Oil and More',
    inStock: true,
    quantity: 80
  },
  {
    name: 'Chili Powder',
    description: 'Red chili powder - 200g',
    price: 60,
    image: 'https://images.unsplash.com/photo-1569783184919-b9615d06fb57?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8UmVkJTIwY2hpbGklMjBwb3dkZXJ8ZW58MHx8MHx8fDA%3D',
    category: 'Masala, Oil and More',
    inStock: true,
    quantity: 90
  },
  {
    name: 'Cumin Seeds',
    description: 'Cumin seeds - 100g',
    price: 40,
    image: 'https://images.unsplash.com/photo-1601723897386-e5df0c749fb7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q3VtaW4lMjBzZWVkc3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Masala, Oil and More',
    inStock: true,
    quantity: 120
  },
  {
    name: 'Garam Masala',
    description: 'Garam masala - 100g',
    price: 80,
    image: 'https://images.unsplash.com/photo-1603122612817-2fe0e0631a93?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8R2FyYW0lMjBtYXNhbGF8ZW58MHx8MHx8fDA%3D',
    category: 'Masala, Oil and More',
    inStock: true,
    quantity: 70
  },
  {
    name: 'Olive Oil',
    description: 'Extra virgin olive oil - 500ml',
    price: 300,
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8T2xpdmUlMjBPaWx8ZW58MHx8MHx8fDA%3D',
    category: 'Masala, Oil and More',
    inStock: true,
    quantity: 50
  },

  // Sauces and Spreads
  {
    name: 'Tomato Ketchup',
    description: 'Tomato ketchup - 500g',
    price: 100,
    image: 'https://media.istockphoto.com/id/1223318825/photo/ketchup-with-french-fries.webp?a=1&b=1&s=612x612&w=0&k=20&c=HczpEiDVCdvpPFVQMQ_HOqxb7-NdoXM4Hs3eOwohxSc=',
    category: 'Sauces and Spreads',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Mayonnaise',
    description: 'Egg mayonnaise - 250g',
    price: 80,
    image: 'https://images.unsplash.com/photo-1662523978710-1666ee98c9f6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TWF5b25uYWlzZXxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Sauces and Spreads',
    inStock: true,
    quantity: 80
  },
  {
    name: 'Peanut Butter',
    description: 'Creamy peanut butter - 340g',
    price: 200,
    image: 'https://images.unsplash.com/photo-1624684244440-1130c3b65783?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UGVhbnV0JTIwQnV0dGVyfGVufDB8fDB8fHww',
    category: 'Sauces and Spreads',
    inStock: true,
    quantity: 60
  },
  {
    name: 'Mustard Sauce',
    description: 'Yellow mustard sauce - 200g',
    price: 60,
    image: 'https://images.unsplash.com/photo-1638324396220-432156cd9303?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8TXVzdGFyZCUyMFNhdWNlfGVufDB8fDB8fHww',
    category: 'Sauces and Spreads',
    inStock: true,
    quantity: 90
  },
  {
    name: 'Jam',
    description: 'Strawberry jam - 500g',
    price: 150,
    image: 'https://plus.unsplash.com/premium_photo-1663850873212-53e5b5230cf1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U3RyYXdiZXJyeSUyMGphbXxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Sauces and Spreads',
    inStock: true,
    quantity: 70
  },
  {
    name: 'Hot Sauce',
    description: 'Chili hot sauce - 150ml',
    price: 100,
    image: 'https://media.istockphoto.com/id/1162045151/photo/red-hot-chili-jam-with-fresh-ingredients.webp?a=1&b=1&s=612x612&w=0&k=20&c=b8u4Kr8EDDv_QqeG-5seemr2Vdjwfeye8pbVIZpllwI=',
    category: 'Sauces and Spreads',
    inStock: true,
    quantity: 80
  },

  // Organic and Healthy Living
  {
    name: 'Organic Honey',
    description: 'Pure organic honey - 500g',
    price: 300,
    image: 'https://images.unsplash.com/photo-1669384536024-d091ddc00f4c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fFB1cmUlMjBvcmdhbmljJTIwaG9uZXl8ZW58MHx8MHx8fDA%3D',
    category: 'Organic and Healthy Living',
    inStock: true,
    quantity: 50
  },
  {
    name: 'Quinoa',
    description: 'Organic quinoa - 500g',
    price: 200,
    image: 'https://images.unsplash.com/photo-1544535754-d429f7a0cf95?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8T3JnYW5pYyUyMHF1aW5vYXxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Organic and Healthy Living',
    inStock: true,
    quantity: 60
  },
  {
    name: 'Chia Seeds',
    description: 'Organic chia seeds - 200g',
    price: 150,
    image: 'https://images.unsplash.com/photo-1642497393633-a19e9231fb92?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2hpYSUyMFNlZWRzfGVufDB8fDB8fHww',
    category: 'Organic and Healthy Living',
    inStock: true,
    quantity: 80
  },
  {
    name: 'Almond Milk',
    description: 'Organic almond milk - 1L',
    price: 250,
    image: 'https://images.unsplash.com/photo-1592250565142-07d48f32117b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8QWxtb25kJTIwTWlsa3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Organic and Healthy Living',
    inStock: true,
    quantity: 70
  },
  {
    name: 'Flax Seeds',
    description: 'Organic flax seeds - 200g',
    price: 100,
    image: 'https://images.unsplash.com/photo-1642497393790-c5751b818e1b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RmxheCUyMFNlZWRzfGVufDB8fDB8fHww',
    category: 'Organic and Healthy Living',
    inStock: true,
    quantity: 90
  },
  {
    name: 'Organic Tea',
    description: 'Organic green tea - pack of 25',
    price: 150,
    image: 'https://images.unsplash.com/photo-1641997827830-12fa1d1a238d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8T3JnYW5pYyUyMGdyZWVuJTIwdGVhfGVufDB8fDB8fHww',
    category: 'Organic and Healthy Living',
    inStock: true,
    quantity: 60
  },

  // Baby Care
  {
    name: 'Baby Diapers',
    description: 'Disposable diapers - pack of 20',
    price: 300,
    image: 'https://images.unsplash.com/photo-1584839404042-8bc21d240e91?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QmFieSUyMERpYXBlcnN8ZW58MHx8MHx8fDA%3D',
    category: 'Baby Care',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Baby Wipes',
    description: 'Baby wipes - pack of 80',
    price: 150,
    image: 'https://images.unsplash.com/photo-1734599397715-f030c6d206a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QmFieSUyMHdpcGVzfGVufDB8fDB8fHww',
    category: 'Baby Care',
    inStock: true,
    quantity: 120
  },
  {
    name: 'Baby Shampoo',
    description: 'Gentle baby shampoo - 200ml',
    price: 200,
    image: 'https://images.unsplash.com/photo-1750085894110-b2e2f11d5e8b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QmFieSUyMFNoYW1wb298ZW58MHx8MHx8fDA%3D',
    category: 'Baby Care',
    inStock: true,
    quantity: 80
  },
  {
    name: 'Baby Lotion',
    description: 'Moisturizing baby lotion - 300ml',
    price: 250,
    image: 'https://images.unsplash.com/photo-1750085036915-6e21c6981586?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QmFieSUyMExvdGlvbnxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Baby Care',
    inStock: true,
    quantity: 70
  },
  {
    name: 'Baby Powder',
    description: 'Talc-free baby powder - 200g',
    price: 100,
    image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFieSUyMHBvd2RlcnxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Baby Care',
    inStock: true,
    quantity: 90
  },
  {
    name: 'Baby Oil',
    description: 'Baby massage oil - 100ml',
    price: 150,
    image: 'https://images.unsplash.com/photo-1750085036915-6e21c6981586?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QmFieSUyME9pbHxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Baby Care',
    inStock: true,
    quantity: 60
  },

  // Pharma and Wellness
  {
    name: 'Paracetamol',
    description: 'Pain relief tablets - pack of 10',
    price: 20,
    image: 'https://images.unsplash.com/photo-1588718889344-f7bd7a565d20?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8UGFyYWNldGFtb2x8ZW58MHx8MHx8fDA%3D',
    category: 'Pharma and Wellness',
    inStock: true,
    quantity: 200
  },
  {
    name: 'Multivitamin',
    description: 'Daily multivitamin tablets - pack of 30',
    price: 300,
    image: 'https://plus.unsplash.com/premium_photo-1730988915408-209c1ab59554?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TXVsdGl2aXRhbWlufGVufDB8fDB8fHww',
    category: 'Pharma and Wellness',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Band Aids',
    description: 'Adhesive band aids - pack of 20',
    price: 50,
    image: 'https://plus.unsplash.com/premium_photo-1679511008033-d10c54942d12?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QmFuZCUyMEFpZHN8ZW58MHx8MHx8fDA%3D',
    category: 'Pharma and Wellness',
    inStock: true,
    quantity: 150
  },
  {
    name: 'Antiseptic Cream',
    description: 'Antiseptic cream - 20g',
    price: 40,
    image: 'https://plus.unsplash.com/premium_photo-1681408059542-a1064484b918?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QW50aXNlcHRpYyUyMENyZWFtfGVufDB8fDB8fHww',
    category: 'Pharma and Wellness',
    inStock: true,
    quantity: 120
  },
  {
    name: 'Cough Syrup',
    description: 'Cough syrup - 100ml',
    price: 80,
    image: 'https://images.unsplash.com/photo-1635166304271-04931640a450?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q291Z2glMjBTeXJ1cHxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Pharma and Wellness',
    inStock: true,
    quantity: 90
  },
  {
    name: 'Vitamin C Tablets',
    description: 'Vitamin C effervescent tablets - pack of 15',
    price: 150,
    image: 'https://images.unsplash.com/photo-1740592754365-2117f5977528?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Vml0YW1pbiUyMEMlMjBUYWJsZXRzfGVufDB8fDB8fHww',
    category: 'Pharma and Wellness',
    inStock: true,
    quantity: 80
  },

  // Cleaning Essentials
  {
    name: 'Floor Cleaner',
    description: 'Disinfectant floor cleaner - 1L',
    price: 150,
    image: 'https://images.unsplash.com/photo-1749214317455-efbdd57df844?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Rmxvb3IlMjBDbGVhbmVyfGVufDB8fDB8fHww',
    category: 'Cleaning Essentials',
    inStock: true,
    quantity: 80
  },
  {
    name: 'Dishwash Liquid',
    description: 'Lemon dishwash liquid - 500ml',
    price: 100,
    image: 'https://images.unsplash.com/photo-1623008548370-90e908279959?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8RGlzaHdhc2glMjBMaXF1aWR8ZW58MHx8MHx8fDA%3D',
    category: 'Cleaning Essentials',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Laundry Detergent',
    description: 'Laundry detergent powder - 1kg',
    price: 200,
    image: 'https://images.unsplash.com/photo-1646013976311-d7de74c2f679?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TGF1bmRyeSUyMGRldGVyZ2VudCUyMHBvd2RlcnxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Cleaning Essentials',
    inStock: true,
    quantity: 60
  },
  {
    name: 'Glass Cleaner',
    description: 'Glass cleaner spray - 500ml',
    price: 120,
    image: 'https://plus.unsplash.com/premium_photo-1678718607647-88dcf5826c48?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8R2xhc3MlMjBjbGVhbmVyJTIwc3ByYXl8ZW58MHx8MHx8fDA%3D',
    category: 'Cleaning Essentials',
    inStock: true,
    quantity: 70
  },
  {
    name: 'Toilet Cleaner',
    description: 'Toilet cleaner - 500ml',
    price: 80,
    image: 'https://media.istockphoto.com/id/1253422322/photo/cleaning-toilet-bowl.webp?a=1&b=1&s=612x612&w=0&k=20&c=8vYqErfieM_UIshn8p588n9gNTq42fX5YvzWNUXottI=',
    category: 'Cleaning Essentials',
    inStock: true,
    quantity: 90
  },
  {
    name: 'Sponge Scrubber',
    description: 'Kitchen sponge scrubber - pack of 3',
    price: 50,
    image: 'https://media.istockphoto.com/id/136649276/photo/kitchen-sponge.webp?a=1&b=1&s=612x612&w=0&k=20&c=lV3GbDdtH9FVbgrFqG2nwFJzwlbsrOhOYn9VCBtFSfg=',
    category: 'Cleaning Essentials',
    inStock: true,
    quantity: 120
  },

  // Home and Office
  {
    name: 'Desk Lamp',
    description: 'LED desk lamp',
    price: 500,
    image: 'https://images.unsplash.com/photo-1571406487954-dc11b0c0767d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TEVEJTIwZGVzayUyMGxhbXB8ZW58MHx8MHx8fDA%3D',
    category: 'Home and Office',
    inStock: true,
    quantity: 50
  },
  {
    name: 'Office Chair',
    description: 'Ergonomic office chair',
    price: 3000,
    image: 'https://images.unsplash.com/photo-1688578735427-994ecdea3ea4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8T2ZmaWNlJTIwQ2hhaXJ8ZW58MHx8MHx8fDA%3D',
    category: 'Home and Office',
    inStock: true,
    quantity: 20
  },
  {
    name: 'Notebook Stand',
    description: 'Laptop stand',
    price: 800,
    image: 'https://images.unsplash.com/photo-1623251606108-512c7c4a3507?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TGFwdG9wJTIwc3RhbmR8ZW58MHx8MHx8fDA%3D',
    category: 'Home and Office',
    inStock: true,
    quantity: 40
  },
  {
    name: 'File Folder',
    description: 'Plastic file folder - pack of 10',
    price: 200,
    image: 'https://plus.unsplash.com/premium_photo-1677402408071-232d1c3c3787?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UGxhc3RpYyUyMGZpbGUlMjBmb2xkZXJ8ZW58MHx8MHx8fDA%3D',
    category: 'Home and Office',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Wall Clock',
    description: 'Analog wall clock',
    price: 300,
    image: 'https://images.unsplash.com/photo-1639369483806-78ff6328402f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QW5hbG9nJTIwd2FsbCUyMGNsb2NrfGVufDB8fDB8fHww',
    category: 'Home and Office',
    inStock: true,
    quantity: 60
  },
  {
    name: 'Mouse Pad',
    description: 'Ergonomic mouse pad',
    price: 100,
    image: 'https://images.unsplash.com/photo-1650566301820-ded93a1bb635?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TW91c2UlMjBQYWR8ZW58MHx8MHx8fDA%3D',
    category: 'Home and Office',
    inStock: true,
    quantity: 80
  },

  // Personal Care
  {
    name: 'Shampoo',
    description: 'Herbal shampoo - 400ml',
    price: 200,
    image: 'https://images.unsplash.com/photo-1689893265427-d7da200eff05?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8SGVyYmFsJTIwc2hhbXBvb3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Personal Care',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Toothpaste',
    description: 'Fluoride toothpaste - 100g',
    price: 50,
    image: 'https://images.unsplash.com/photo-1610216690558-4aee861f4ab3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fFRvb3RocGFzdGV8ZW58MHx8MHx8fDA%3D',
    category: 'Personal Care',
    inStock: true,
    quantity: 150
  },
  {
    name: 'Body Lotion',
    description: 'Moisturizing body lotion - 300ml',
    price: 150,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Qm9keSUyMExvdGlvbnxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Personal Care',
    inStock: true,
    quantity: 80
  },
  {
    name: 'Face Wash',
    description: 'Gentle face wash - 100ml',
    price: 100,
    image: 'https://images.unsplash.com/photo-1653919198052-546d44e2458e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RmFjZSUyMFdhc2h8ZW58MHx8MHx8fDA%3D',
    category: 'Personal Care',
    inStock: true,
    quantity: 90
  },
  {
    name: 'Soap',
    description: 'Antibacterial soap - pack of 3',
    price: 60,
    image: 'https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8U29hcHxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Personal Care',
    inStock: true,
    quantity: 120
  },
  {
    name: 'Deodorant',
    description: 'Roll-on deodorant - 50ml',
    price: 150,
    image: 'https://images.unsplash.com/photo-1601065732186-512e2ab8f856?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGVvZG9yYW50fGVufDB8fDB8fHww',
    category: 'Personal Care',
    inStock: true,
    quantity: 70
  },

  // Pet Care
  {
    name: 'Dog Food',
    description: 'Dry dog food - 1kg',
    price: 300,
    image: 'https://images.unsplash.com/photo-1655210913315-e8147faf7600?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fERvZyUyMEZvb2R8ZW58MHx8MHx8fDA%3D',
    category: 'Pet Care',
    inStock: true,
    quantity: 50
  },
  {
    name: 'Cat Litter',
    description: 'Clumping cat litter - 5kg',
    price: 400,
    image: 'https://images.unsplash.com/photo-1727510153658-643787acb16a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q2F0JTIwTGl0dGVyfGVufDB8fDB8fHww',
    category: 'Pet Care',
    inStock: true,
    quantity: 40
  },
  {
    name: 'Pet Shampoo',
    description: 'Pet shampoo - 200ml',
    price: 200,
    image: 'https://media.istockphoto.com/id/646847616/photo/bathing-a-dog.webp?a=1&b=1&s=612x612&w=0&k=20&c=C6TbC65KvAfoyOwZtyDBrkvEsSXhfVQZfuBnXX-CY1w=',
    category: 'Pet Care',
    inStock: true,
    quantity: 60
  },
  {
    name: 'Dog Leash',
    description: 'Adjustable dog leash',
    price: 150,
    image: 'https://images.unsplash.com/photo-1661222440173-7c69627be903?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8RG9nJTIwTGVhc2h8ZW58MHx8MHx8fDA%3D',
    category: 'Pet Care',
    inStock: true,
    quantity: 70
  },
  {
    name: 'Cat Toy',
    description: 'Mouse cat toy',
    price: 100,
    image: 'https://images.unsplash.com/photo-1619043544743-b72f69e2a077?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Q2F0JTIwVG95fGVufDB8fDB8fHww',
    category: 'Pet Care',
    inStock: true,
    quantity: 100
  },
  {
    name: 'Bird Food',
    description: 'Bird seed mix - 500g',
    price: 80,
    image: 'https://media.istockphoto.com/id/157312139/photo/northern-cardinal-on-birdfeeder.webp?a=1&b=1&s=612x612&w=0&k=20&c=MfniMpAZtS1fsPoHdinaSDNrHIXg90_LLpKpkO1lPOw=',
    category: 'Pet Care',
    inStock: true,
    quantity: 80
  }
];

const sampleDeliveryPartners = [
  {
    name: 'Rahul Kumar',
    phone: '+91 9876543210',
    vehicleNumber: 'DL-01-AB-1234',
    isAvailable: true,
    location: { lat: 28.6139, lng: 77.2090 }
  },
  {
    name: 'Amit Singh',
    phone: '+91 9876543211',
    vehicleNumber: 'DL-02-CD-5678',
    isAvailable: true,
    location: { lat: 28.6129, lng: 77.2295 }
  },
  {
    name: 'Rajesh Gupta',
    phone: '+91 9876543212',
    vehicleNumber: 'DL-03-EF-9012',
    isAvailable: true,
    location: { lat: 28.6169, lng: 77.2065 }
  },
  {
    name: 'Vikash Yadav',
    phone: '+91 9876543213',
    vehicleNumber: 'DL-04-GH-3456',
    isAvailable: true,
    location: { lat: 28.6149, lng: 77.2085 }
  },
  {
    name: 'Akash Verma',
    phone: '+91 9876543214',
    vehicleNumber: 'DL-05-IJ-7890',
    isAvailable: true,
    location: { lat: 28.6159, lng: 77.2075 }
  }
];

async function seedDatabase() {
  try {
    // Clear existing data
    await Product.deleteMany({});
    await DeliveryPartner.deleteMany({});

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log('Sample products inserted');

    // Insert sample delivery partners
    await DeliveryPartner.insertMany(sampleDeliveryPartners);
    console.log('Sample delivery partners inserted');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();