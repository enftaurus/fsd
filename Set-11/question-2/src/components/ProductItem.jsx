// Stateless component - only uses props
function ProductItem({ name, price, discount, image }) {
  return (
    <div className="product">
      {/* JSX attributes for image */}
      <img src={image} alt={name} width="100%" />
      <h3>{name}</h3>
      <p className="old-price">Rs. {price}</p>
      {/* Expression in JSX to calculate discount price */}
      <p className="new-price">Rs. {price - (price * discount) / 100}</p>
      <p className="off">{discount}% off</p>
    </div>
  )
}

export default ProductItem
