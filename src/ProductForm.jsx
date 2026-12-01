import { useState } from "react";

const CATEGORIES = ["Electronics", "Home", "Accessories"];

// If productToEdit is given -> EDIT MODE, otherwise -> ADD MODE
function ProductForm({ productToEdit, onSubmit, onCancel }) {
  const isEditMode = Boolean(productToEdit);

  const [formData, setFormData] = useState({
    name: productToEdit ? productToEdit.name : "",
    price: productToEdit ? productToEdit.price : "",
    category: productToEdit ? productToEdit.category : "",
  });
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const newErrors = {};
    if (formData.name.trim() === "")
      newErrors.name = "Product name is required.";
    if (formData.price === "" || Number(formData.price) <= 0)
      newErrors.price = "Price must be a number greater than 0.";
    if (formData.category === "")
      newErrors.category = "Please select a category.";
    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the page from refreshing
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onSubmit({
      name: formData.name.trim(),
      price: Number(formData.price),
      category: formData.category,
    });
  }

  return (
    <div className="overlay">
      <form className="modal" onSubmit={handleSubmit}>
        <span className={isEditMode ? "badge badge-edit" : "badge badge-add"}>
          {isEditMode ? "EDIT MODE" : "ADD MODE"}
        </span>
        <h2>{isEditMode ? "Edit product" : "Add a product"}</h2>

        <label htmlFor="name">Product name</label>
        <input
          id="name"
          name="name"
          placeholder="Enter product name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p className="field-error">{errors.name}</p>}

        <label htmlFor="price">Price</label>
        <input
          id="price"
          name="price"
          type="number"
          placeholder="Enter price"
          value={formData.price}
          onChange={handleChange}
        />
        {errors.price && <p className="field-error">{errors.price}</p>}

        <label htmlFor="category">Category</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="">Select category</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.category && <p className="field-error">{errors.category}</p>}

        <div className="modal-buttons">
          <button
            type="submit"
            className={isEditMode ? "btn btn-save" : "btn btn-primary"}
          >
            {isEditMode ? "Save" : "Add"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;
