import Navbar from './components/Navbar'
import ProductList from './components/ProductList'

const username = 'Rahul'

function App() {
  // JSX template for the header
  const header = (
    <header className="header">
      <h1>Welcome to Our Store</h1>
      <p>Best prices on daily use products</p>
    </header>
  )

  return (
    <div>
      <Navbar username={username} />
      {header}
      <ProductList />
    </div>
  )
}

export default App
