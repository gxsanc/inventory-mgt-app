import { useState, useEffect, useCallback } from "react";
import { Routes, Route, useNavigate, useParams } from "react-router";

import TestPage from "./pages/TestPage.jsx";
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

function ProductDetailsPage({ products }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((product) => String(product.id) === id);

  if (!product) {
    return <p>Product not found.</p>;
  }

  return <ProductDetails product={product} onBack={() => navigate("/")} />;
}

function App() {
  // ----- ROUTING -----

  const navigate = useNavigate();

  // ----- STATE -----

  const [products, setProducts] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");

  const [isFormOpen, setIsFormOpen] = useState(false);

  const [productToEdit, setProductToEdit] = useState(null);

  const [productToDelete, setProductToDelete] = useState(null);

  const [selectedProduct, setSelectedProduct] = useState(null);

  const [snackbar, setSnackbar] = useState(null);

  // ----- VIEW PRODUCT -----

  function viewProduct(product) {
    navigate(`/products/${product.id}`);
  }

  // ----- LOAD PRODUCTS -----

  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(data);
      })
      .catch(() => {
        showSnackbar(
          "error",
          "Unable to load products. Is the JSON server running?",
        );
      });
  }, []);

  // ----- SNACKBAR -----

  function showSnackbar(type, message) {
    setSnackbar({
      type: type,
      message: message,
    });
  }

  const closeSnackbar = useCallback(() => {
    setSnackbar(null);
  }, []);

  // ----- PRODUCT FORM -----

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

  // ----- ADD / UPDATE PRODUCT -----

  async function handleFormSubmit(formData) {
    try {
      //  EDIT EXISTING PRODUCT
      if (productToEdit) {
        const updated = await updateProduct(productToEdit.id, {
          ...productToEdit,
          ...formData,
        });

        setProducts((previousProducts) =>
          previousProducts.map((product) =>
            product.id === updated.id ? updated : product,
          ),
        );

        showSnackbar("success", "The product is updated successfully.");
      } else {
        // Get all existing product IDs
        const productIds = products.map((product) => Number(product.id));

        // Find the next ID
        const nextId = productIds.length > 0 ? Math.max(...productIds) + 1 : 1;

        // Build the new product
        const newProduct = {
          ...formData,
          id: String(nextId),
        };

        // Save the product
        const created = await createProduct(newProduct);

        // Add it to the product list
        setProducts((previousProducts) => [...previousProducts, created]);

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

  // ----- DELETE PRODUCT -----

  async function handleConfirmDelete() {
    if (!productToDelete) {
      return;
    }

    const productId = productToDelete.id;

    try {
      await deleteProduct(productId);

      setProducts((previousProducts) =>
        previousProducts.filter((product) => product.id !== productId),
      );

      showSnackbar("success", "The product is deleted successfully.");
    } catch {
      showSnackbar(
        "error",
        "There is an error in deleting the product. Please try again later.",
      );
    }

    setProductToDelete(null);
  }

  // ----- SEARCH -----

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // ----- INVENTORY PAGE -----

  const inventoryPage = (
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
              onView={viewProduct}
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

  // ----- ROUTES -----

  return (
    <Routes>
      <Route path="/test" element={<TestPage />} />

      <Route
        path="/products/:id"
        element={<ProductDetailsPage products={products} />}
      />

      <Route path="*" element={inventoryPage} />
    </Routes>
  );
}

export default App;
