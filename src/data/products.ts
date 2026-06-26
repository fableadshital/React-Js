import img1 from '../assets/img1.png';
import img2 from '../assets/img2.png';
import img3 from '../assets/img3.png';
import img4 from '../assets/img4.png';
import img5 from '../assets/img5.png';
import img6 from '../assets/img6.png';
import img7 from '../assets/img7.png';
import img8 from '../assets/img8.png';
import img9 from '../assets/img9.png';

// import h9Image from '../assets/h9.png';
// import img6 from '../assets/img6.png';
// import img7 from '../assets/img7.png';
// import img8 from '../assets/img8.png';
// import img9 from '../assets/img9.png';
// import h14Image from '../assets/h14.png';
// import h15Image from '../assets/h15.png';
// import h16Image from '../assets/h16.png';
// import h18Image from '../assets/h18.png';

export interface Product {
  id: number;
  name: string;
  price: number;
  img: string;
  desc: string;
}
export interface category {
  id: number;
  name: string;
  img: string;
}
export interface Shop {
  id: number;
  name: string;
  price: number;
  img: string;
  desc: string;
  category:string;
  color:string;
}
export const categories: category[] = [
  { id: 1, name: "Yellow Breeze Dress", img: img1 },
  { id: 2, name: "Boho White Maxi Dress", img: img2 },
  { id: 3, name: "Pink Floral Puff Dress", img: img3},
  { id: 4, name: "Yellow Breeze Dress", img: img4},
];
export const BEST_SELLERS: Product[] = [
  { id: 1, name: 'Beige High Neck Top', price: 399, img: img1, desc: 'Soft stretch high-neck top with a sleek fit and full sleeves. Perfect for casual and winter styling.' },
  { id: 2, name: 'Blush Pink Turtleneck Top', price: 699, img: img2, desc: 'Elegant blush pink turtleneck designed with a slim silhouette and comfortable fabric for everyday wear..' },
  { id: 3, name: 'Rose Pink Slim Fit Top', price: 499, img: img3, desc: 'Trendy rose pink fitted top featuring a soft knit texture and stylish high neck design.' },
  { id: 4, name: 'Maroon Ribbed Turtleneck Top', price: 899, img: img4, desc: 'Classic maroon ribbed turtleneck with a warm, body-hugging fit ideal for chic winter outfits..' },
];

export const NEW_ARRIVALS: Product[] = [
  { id: 5, name: 'Yellow Breeze Dress', price: 399, img: img5, desc: 'Soft stretch high-neck top with a sleek fit and full sleeves. Perfect for casual and winter styling.' },
  { id: 6, name: 'Boho White Maxi Dress', price: 999, img: img6, desc: 'Soft stretch high-neck top with a sleek fit and full sleeves. Perfect for casual and winter styling.' },
  { id: 7, name: 'Pink Floral Puff Dress', price: 599, img: img7, desc: 'Soft stretch high-neck top with a sleek fit and full sleeves. Perfect for casual and winter styling.' },

  { id: 8, name: 'Yellow Breeze Dress', price: 449, img: img8, desc: 'Soft stretch high-neck top with a sleek fit and full sleeves. Perfect for casual and winter styling.' },

];

export const ALL_PRODUCTS = [...BEST_SELLERS, ...NEW_ARRIVALS];

// export const SHOP: Shop[] = [
//   { id: 1, name: 'Yellow Casual Mini Dress', price: 399, img: img1, desc: 'Bright yellow casual mini dress with soft fabric and stylish modern look',category:'Casual Summer Dress',color: '#E1E8E1' },
//   { id: 2, name: 'Warrick White Vase 14"', price: 699, img: img2, desc: 'Soft stretch high-neck top with a sleek fit and full sleeves. Perfect for casual and winter styling..',category:'Casual Summer Dress',color:'#D9B8A9' },
//   { id: 3, name: 'Porcelain Dinner Plate', price: 499, img: img3, desc: 'Soft stretch high-neck top with a sleek fit and full sleeves. Perfect for casual and winter styling..',category:'Maxi Dress',color: '#A55D5D'},
//   { id: 4, name: 'Warrick White Vase 20', price: 899, img: img4, desc: 'Soft stretch high-neck top with a sleek fit and full sleeves. Perfect for casual and winter styling..',category:'Maxi Dress',color: "#D9B8A9"},
//   { id: 5, name: 'Porcelain Dinner Plate', price: 399, img: img5, desc: 'Soft stretch high-neck top with a sleek fit and full sleeves. Perfect for casual and winter styling..',category:'Floral Dress',color: "#E1E8E1"},
//   { id: 6, name: 'Ophelia Matte Natural Vase', price: 999, img: img6, desc: 'Soft stretch high-neck top with a sleek fit and full sleeves. Perfect for casual and winter styling..',category:'Floral Dress',color: "#D9B8A9"},
//   { id: 7, name: 'Porcelain Dinner Plate', price: 599, img: img7, desc: 'Soft stretch high-neck top with a sleek fit and full sleeves. Perfect for casual and winter styling..',category:'Furniture',color: "#E1E8E1"},
//   { id: 8, name: 'Luana Bowl', price: 449, img: img8, desc: 'Soft stretch high-neck top with a sleek fit and full sleeves. Perfect for casual and winter styling..',category:'Turtleneck Top',color: '#FFFFFF'},
//   { id: 9, name: 'Luana Bowl', price: 559, img: img9, desc: 'Soft stretch high-neck top with a sleek fit and full sleeves. Perfect for casual and winter styling..',category:'Turtleneck Top',color: '#FFFFFF'},
// ]

export const SHOP: Shop[] = [

  {
    id: 1,
    name: 'Black & white Street Style Outfit',
    price: 399,
    img: img1,
    desc: 'Bright yellow casual mini dress with soft fabric and stylish modern look.',
    category: 'Casual Summer Dress',
    color: "#E4C23A",
  },

  {
    id: 2,
    name: 'Black & Red Street Style Outfit',
    price: 699,
    img: img2,
    desc: 'Modern black and red fashion outfit with trendy urban styling.',
    category: 'Casual Wear',
    color:   "#D96A8A",
  },

  {
    id: 3,
    name: 'White Boho Maxi Dress',
    price: 499,
    img: img3,
    desc: 'Elegant white boho maxi dress perfect for summer and beach styling.',
    category: 'Maxi Dress',
    color:   "#F5F1E8",

  },

  {
    id: 4,
    name: 'Pink Turtleneck Full Sleeve Top',
    price: 899,
    img: img4,
    desc: 'Soft stretch pink turtleneck top with sleek winter styling.',
    category: 'Turtleneck Top',
    color:  "#D96A8A",
  },

  {
    id: 5,
    name: 'Beige Soft Knit Sweater',
    price: 399,
    img: img5,
    desc: 'Minimal beige knit sweater with soft comfortable fabric.',
    category: 'Knitwear',
    color: '#DCC7B8'
  },

  {
    id: 6,
    name: 'Burgundy High Neck Slim Fit Top',
    price: 999,
    img: img6,
    desc: 'Elegant burgundy high neck top with modern slim fit design.',
    category: 'Turtleneck Top',
    color: "#6B0F1A",
  },

  {
    id: 7,
    name: 'Light Pink Winter Sweater',
    price: 599,
    img: img7,
    desc: 'Soft light pink sweater designed for cozy winter styling.',
    category: 'Winter Wear',
    color:  "#E8CFCF",
  },

  {
    id: 8,
    name: 'Cream Casual Skirt Outfit',
    price: 449,
    img: img8,
    desc: 'Elegant cream casual outfit with modern soft styling.',
    category: 'Casual Wear',
    color:   "#E8D8BE",
  },

  {
    id: 9,
    name: 'Red Floral Summer Dress',
    price: 559,
    img: img9,
    desc: 'Stylish red floral dress perfect for summer fashion looks.',
    category: 'Floral Dress',
    color:  "#D64545"
  },

];