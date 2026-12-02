import { useState, useEffect, useCallback } from "react";
import Header from "./Header.jsx";
import SearchBar from "./SearchBar.jsx";
import ProductList from "./ProductList.jsx";
import ProductForm from "./ProductForm.jsx";
import DeleteConfirm from "./DeleteConfirm.jsx";
import Snackbar from "./SnackBar.jsx";
import ProductDetails from "./ProductDetails.jsx";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "./api2/productApi.js";
import "./App.css";

function App() {
  // ----- STATE -----
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [snackbar, setSnackbar] = useState(null); // { type, message }

  // ----- READ: load products once when the app starts -----
  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch(() =>
        showSnackbar(
          "error",
          "Unable to load products. Is the JSON server running?",
        ),
      );
  }, []);

  function showSnackbar(type, message) {
    setSnackbar({ type, message });
  }

  // useCallback keeps the same function between renders (used by Snackbar's useEffect)
  const closeSnackbar = useCallback(() => setSnackbar(null), []);

  // ----- OPEN / CLOSE FORM -----
  function openAddForm() {
    setProductToEdit(null);
    setIsFormOpen(true);
  }

  function openEditForm(product) {
    setProductToEdit(product);
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setProductToEdit(null);
  }

  // ----- CREATE + UPDATE -----
  async function handleFormSubmit(formData) {
    try {
      if (productToEdit) {
        // UPDATE: keep other fields (like description), replace edited ones
        const updated = await updateProduct(productToEdit.id, {
          ...productToEdit,
          ...formData,
        });
        setProducts((prev) =>
          prev.map((p) => (p.id === updated.id ? updated : p)),
        );
        showSnackbar("success", "The product is updated successfully.");
      } else {
        // CREATE: generate the next ID (user does not enter it)
        const nextId =
          products.length > 0
            ? Math.max(...products.map((p) => Number(p.id))) + 1
            : 1;
        const created = await createProduct({
          id: String(nextId),
          ...formData,
        });
        setProducts((prev) => [...prev, created]);
        showSnackbar("success", "The product is added successfully.");
      }
      closeForm();
    } catch {
      showSnackbar(
        "error",
        "There is an error in submitting the form. Please try again later.",
      );
    }
  }

  // ----- DELETE -----
  async function handleConfirmDelete() {
    if (!productToDelete) return;

    const productId = productToDelete.id;
    try {
      await deleteProduct(productId);
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      showSnackbar("success", "The product is deleted successfully.");
    } catch {
      showSnackbar(
        "error",
        "There is an error in deleting the product. Please try again later.",
      );
    }
    setProductToDelete(null);
  }

  // ----- SEARCH (by product name) -----
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // ----- RENDER -----
  return (
    <div className="app">
      <Header
        label={selectedProduct ? "Products" : "Admin"}
        onLabelClick={() => setSelectedProduct(null)}
      />

      {snackbar && (
        <Snackbar
          type={snackbar.type}
          message={snackbar.message}
          onClose={closeSnackbar}
        />
      )}

      <main className="container">
        {selectedProduct ? (
          <ProductDetails
            product={selectedProduct}
            onBack={() => setSelectedProduct(null)}
          />
        ) : (
          <>
            <div className="toolbar">
              <h2>Product list</h2>
              <SearchBar value={searchTerm} onChange={setSearchTerm} />
              <button className="btn btn-primary" onClick={openAddForm}>
                Add product
              </button>
            </div>

            <ProductList
              products={filteredProducts}
              onView={setSelectedProduct}
              onEdit={openEditForm}
              onDelete={setProductToDelete}
            />
          </>
        )}
      </main>

      {isFormOpen && (
        <ProductForm
          key={productToEdit ? productToEdit.id : "new"}
          productToEdit={productToEdit}
          onSubmit={handleFormSubmit}
          onCancel={closeForm}
        />
      )}

      {productToDelete && (
        <DeleteConfirm
          product={productToDelete}
          onConfirm={handleConfirmDelete}
          onCancel={() => setProductToDelete(null)}
        />
      )}
    </div>
  );
}

export default App;
