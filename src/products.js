// Prices are in Korean won.
const image = (name) => `${process.env.PUBLIC_URL}/images/${name}.svg`;

const products = [
  { id: 1, name: 'Notebook', price: 3000, image: image('notebook') },
  { id: 2, name: 'Pen', price: 1500, image: image('pen') },
  { id: 3, name: 'Calculator', price: 18000, image: image('calculator') },
  { id: 4, name: 'Backpack', price: 45000, image: image('backpack') },
  { id: 5, name: 'Mug', price: 9000, image: image('mug') },
];

export default products;
