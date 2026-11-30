import { Component } from 'react'
import ProductItem from './ProductItem'

// Class based component
class ProductList extends Component {
  constructor(props) {
    super(props)
    this.state = {
      products: [
        { id: 1, name: 'Laptop', price: 50000, discount: 10, image: 'https://picsum.photos/id/0/300/200' },
        { id: 2, name: 'Camera', price: 30000, discount: 15, image: 'https://picsum.photos/id/250/300/200' },
        { id: 3, name: 'Shoes', price: 2500, discount: 20, image: 'https://picsum.photos/id/21/300/200' },
        { id: 4, name: 'Coffee Mug', price: 400, discount: 5, image: 'https://picsum.photos/id/30/300/200' },
      ],
    }
  }

  render() {
    return (
      <div className="product-list">
        {this.state.products.map((p) => (
          <ProductItem key={p.id} {...p} />
        ))}
      </div>
    )
  }
}

export default ProductList
