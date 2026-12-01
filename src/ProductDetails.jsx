function ProductDetails({ product, onBack }) {
  return (
    <section className="details">
      <button className="btn btn-secondary" onClick={onBack}>
        ← Back to Products
      </button>

      <div className="details-card">
        <div className="details-image">📦</div>
        <div className="details-info">
          <h2>{product.name}</h2>
          <p className="details-price">
            ₱{Number(product.price).toLocaleString()}
          </p>
          <span className="badge badge-add">{product.category}</span>

          <table className="details-table">
            <tbody>
              <tr>
                <td>Product ID:</td>
                <td>{product.id}</td>
              </tr>
              <tr>
                <td>Category:</td>
                <td>{product.category}</td>
              </tr>
              <tr>
                <td>Price:</td>
                <td>₱{Number(product.price).toLocaleString()}</td>
              </tr>
            </tbody>
          </table>

          {product.description && (
            <>
              <h4>Description:</h4>
              <p>{product.description}</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
