import React from "react";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <p>Copyright ⓒ {year} For Internal Use Only</p>
    </footer>
  );
}

export default Footer;
