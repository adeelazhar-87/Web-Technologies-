require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const products = [
 {name:'Nova X1',price:49999,category:'Phones',image:'/assets/p1.svg',description:'A stylish everyday smartphone with a bright display.',stock:12},
 {name:'Nova X2 Pro',price:72999,category:'Phones',image:'/assets/p2.svg',description:'A powerful phone for work, photos and entertainment.',stock:8},
 {name:'Orbit Lite',price:27999,category:'Phones',image:'/assets/p3.svg',description:'A lightweight smartphone with dependable performance.',stock:15},
 {name:'Orbit Max',price:58999,category:'Phones',image:'/assets/p4.svg',description:'Large-screen phone with long-lasting battery life.',stock:7},
 {name:'Aero Buds',price:6999,category:'Audio',image:'/assets/p5.svg',description:'Wireless earbuds for calls, music and daily use.',stock:20},
 {name:'Pulse Watch',price:11999,category:'Accessories',image:'/assets/p6.svg',description:'A smart wearable for notifications and activity tracking.',stock:10},
 {name:'USB-C Fast Charger',price:3499,category:'Accessories',image:'/assets/p1.svg',description:'Compact fast charger for compatible devices.',stock:25},
 {name:'Clear Case',price:1499,category:'Accessories',image:'/assets/p2.svg',description:'Transparent protective case with a slim profile.',stock:30},
 {name:'Power Bank 20K',price:8499,category:'Accessories',image:'/assets/p3.svg',description:'High-capacity power bank for travel and daily use.',stock:14}
];
(async()=>{try{if(!process.env.MONGO_URI)throw new Error('MONGO_URI missing; create .env from .env.example');await mongoose.connect(process.env.MONGO_URI);console.log('Connected to MongoDB');await Product.deleteMany({});await Product.insertMany(products);console.log('Seeded exactly 9 products');}catch(e){console.error('Seed failed:',e.message);process.exitCode=1;}finally{await mongoose.disconnect();}})();
