import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      const totalQuantity = cartList.reduce(
        (total, item) => item.quantity + total,
        0,
      )

      const totalPrice = cartList.reduce((total, item) => item.price + total, 0)

      return (
        <>
          <div className="total-order-card">
            <h1 className="total-order-text">Order Total:</h1>
            <h1 className="order-span">Rs {totalQuantity * totalPrice}/-</h1>

            <p className="total-order-text">{cartList.length} items in cart</p>
            <button type="button" className="cart-btn">
              Checkout
            </button>
          </div>
        </>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
