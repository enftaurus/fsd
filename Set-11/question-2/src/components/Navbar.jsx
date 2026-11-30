// Functional component
function Navbar(props) {
  // ES6 template literal
  const greeting = `Hello, ${props.username}!`

  return (
    <nav className="navbar">
      <h2>My Store</h2>
      <ul>
        <li>Home</li>
        <li>Products</li>
        <li>Cart</li>
      </ul>
      <span>{greeting}</span>
    </nav>
  )
}

export default Navbar
