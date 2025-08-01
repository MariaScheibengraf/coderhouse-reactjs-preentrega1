import './CartWidget.css'

function CartWidget() {
  const cantidad = 2

  return (
    <div className="cart-widget">
      🛒 Mi carrito ({cantidad})
    </div>
  )
}

export default CartWidget