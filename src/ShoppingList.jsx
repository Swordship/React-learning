// This is our data. In a real app, this would probably
// come from props or be fetched from an API.
const products = [
  { title: 'Cabbage', id: 1 },
  { title: 'Garlic', id: 2 },
  { title: 'Apple', id: 3 },
];

export default function ShoppingList() {
  
  // 1. We use .map() to transform the 'products' array.
  //    For each 'product' object in the array...
  const listItems = products.map(product => 
    // 2. ...we return a <li> element.
    <li key={product.id}>
      {product.title}
    </li>
  );

  // 'listItems' is now an array of <li> elements:
  // [
  //   <li key={1}>Cabbage</li>,
  //   <li key={2}>Garlic</li>,
  //   <li key={3}>Apple</li>
  // ]

  // 3. We render that array inside our <ul>
  return (
    <ul>{listItems}</ul>
  );
}