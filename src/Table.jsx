import React from "react";

function Table() {
  return (
    <main>
      <button className="add-button">+ Add Product</button>
      <table className="product-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Wireless Mouse</td>
            <td>₱599</td>
            <td>Electronics</td>
            <td>
              <button>Edit</button> <button>Delete</button>
            </td>
          </tr>
          <tr>
            <td>Coffee Mug</td>
            <td>₱199</td>
            <td>Home</td>
            <td>
              <button>Edit</button> <button>Delete</button>
            </td>
          </tr>
          <tr>
            <td>Backpack</td>
            <td>₱899</td>
            <td>Accessories</td>
            <td>
              <button>Edit</button> <button>Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </main>
  );
}

export default Table;
