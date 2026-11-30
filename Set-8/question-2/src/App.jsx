import ProductDetails from './components/ProductDetails'

// Parent component
function App() {
  const products = [
    { id: 1, name: 'Wireless Mouse', price: 699, brand: 'Logitech', inStock: true },
    { id: 2, name: 'Keyboard', price: 1299, brand: 'HP', inStock: false },
    { id: 3, name: 'Headphones', price: 1999, brand: 'Sony', inStock: true },
  ]

  return (
    <div className="container">
      <h1>Products</h1>
      {products.map((p) => (
        // passing data to child using props
        <ProductDetails
          key={p.id}
          name={p.name}
          price={p.price}
          brand={p.brand}
          inStock={p.inStock}
        />
      ))}
    </div>
  )
}

export default App
