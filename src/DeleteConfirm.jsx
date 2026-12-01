function DeleteConfirm({ product, onConfirm, onCancel }) {
  return (
    <div className="overlay">
      <div className="modal">
        <h2>Delete this product?</h2>
        <div className="delete-body">
          <span className="delete-icon">🗑️</span>
          <p>
            Are you sure you want to delete “{product.name}”? This action cannot
            be undone.
          </p>
        </div>
        <div className="modal-buttons">
          <button className="btn btn-danger" onClick={onConfirm}>
            Delete
          </button>
          <button className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirm;
