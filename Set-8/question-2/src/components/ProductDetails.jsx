// Child component - receives product details through props
function ProductDetails(props) {
  return (
    <div className="product">
      <h3>{props.name}</h3>
      <p>Brand: {props.brand}</p>
      <p>Price: Rs. {props.price}</p>
      <p className={props.inStock ? 'yes' : 'no'}>
        {props.inStock ? 'In Stock' : 'Out of Stock'}
      </p>
    </div>
  )
}

export default ProductDetails
