function ProductRow({ product, onView, onEdit, onDelete }) {
  return (
    <tr>
      <td>{product.id}</td>
      <td>
        <button className="link-button" onClick={() => onView(product)}>
          {product.name}
        </button>
      </td>
      <td>₱{Number(product.price).toLocaleString()}</td>
      <td>{product.category}</td>
      <td className="actions">
        <button
          className="icon-button"
          title="Edit"
          onClick={() => onEdit(product)}
        >
          ✏️
        </button>
        <button
          className="icon-button"
          title="Delete"
          onClick={() => onDelete(product)}
        >
          🗑️
        </button>
      </td>
    </tr>
  );
}

export default ProductRow;
