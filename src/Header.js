import React from "react";

function Header() {
  return (
    <>
      <header className="header">
        <h1>Inventory Management</h1>
      </header>
      <main className="container">
        <h2>Product Inventory</h2>

        <div className="toolbar">
          <input
            type="text"
            placeholder="Search products..."
            className="search"
          />
        </div>
      </main>
    </>
  );
}

export default Header;
