import ProductRow from "./ProductRow";

function ProductList({ products, onView, onEdit, onDelete }) {
  // Empty state: show a friendly message instead of a blank table
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <h3>No products yet</h3>
        <p>Add your first product using the Add product button above.</p>
      </div>
    );
  }

  return (
    <table className="product-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Product</th>
          <th>Price</th>
          <th>Category</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <ProductRow
            key={product.id}
            product={product}
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </tbody>
    </table>
  );
}

export default ProductList;
