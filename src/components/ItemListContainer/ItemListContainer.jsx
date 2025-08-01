import './ItemListContainer.css'

function ItemListContainer({ greeting }) {
  return (
    <section className="item-list">
      <h2>{greeting}</h2>
    </section>
  )
}

export default ItemListContainer