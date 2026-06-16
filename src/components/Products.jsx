const products = [
  {
    name: "Dark Royale",
    img: "https://images.unsplash.com/photo-1549007994-cb92caebd54b",
    description: "Intense 85% dark chocolate with a velvety smooth finish.",
    price: "₹499"
  },
  {
    name: "Caramel Dream",
    img: "https://images.unsplash.com/photo-1511381939415-e44015466834",
    description: "Silky milk chocolate layered with golden salted caramel.",
    price: "₹449"
  },
  {
    name: "Velvet Truffle",
    img: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60",
    description: "Hand-rolled truffles dusted with premium cocoa powder.",
    price: "₹599"
  },
  {
    name: "Rose Petal Bliss",
    img: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52",
    description: "White chocolate infused with dried rose petals and vanilla.",
    price: "₹529"
  },
  {
    name: "Hazelnut Heaven",
    img: "https://images.unsplash.com/photo-1575377222312-dd1a63a51638",
    description: "Creamy milk chocolate packed with roasted whole hazelnuts.",
    price: "₹479"
  },
  {
    name: "Mint Noir",
    img: "https://images.unsplash.com/photo-1481391032119-d89fee407e44",
    description: "Bold dark chocolate with a refreshing cool mint centre.",
    price: "₹459"
  },
  {
    name: "Mango Tango",
    img: "https://images.unsplash.com/photo-1548907040-4baa42d10919",
    description: "Tropical white chocolate with a tangy mango ganache filling.",
    price: "₹519"
  },
  {
    name: "Espresso Elite",
    img: "https://images.unsplash.com/photo-1560008581-09826d1de69e",
    description: "Dark chocolate enriched with single-origin espresso extract.",
    price: "₹549"
  }
];

function Products() {
  return (
    <section
      className="products"
      id="products"
      style={{
        backgroundColor: "#1a0a00",
        padding: "60px 40px",
        fontFamily: "Georgia, serif",
        minHeight: "100vh"
      }}
    >
      <h2
        style={{
          color: "#c8860a",
          fontSize: "2.5rem",
          textAlign: "center",
          marginBottom: "12px"
        }}
      >
        Signature Collection
      </h2>

      <p
        style={{
          color: "#f0e0c0",
          textAlign: "center",
          fontSize: "1rem",
          marginBottom: "48px",
          opacity: 0.8
        }}
      >
        Handcrafted with love — each piece a masterpiece.
      </p>

      <div
        className="product-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "32px",
          maxWidth: "1200px",
          margin: "0 auto"
        }}
      >
        {products.map((item, index) => (
          <div
            className="product-card"
            key={index}
            style={{
              background: "#2a1200",
              border: "1px solid #c8860a",
              borderRadius: "14px",
              overflow: "hidden",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow = "0 12px 30px rgba(200,134,10,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <img
              src={item.img}
              alt={item.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover"
              }}
            />

            <div style={{ padding: "20px" }}>
              <h3
                style={{
                  color: "#c8860a",
                  fontSize: "1.3rem",
                  marginBottom: "8px"
                }}
              >
                {item.name}
              </h3>

              <p
                style={{
                  color: "#f0e0c0",
                  fontSize: "0.9rem",
                  lineHeight: "1.6",
                  marginBottom: "16px",
                  opacity: 0.85
                }}
              >
                {item.description}
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}
              >
                <span
                  style={{
                    color: "#c8860a",
                    fontWeight: "bold",
                    fontSize: "1.1rem"
                  }}
                >
                  {item.price}
                </span>

                <button
                  style={{
                    backgroundColor: "#c8860a",
                    color: "#1a0a00",
                    border: "none",
                    padding: "8px 18px",
                    borderRadius: "8px",
                    fontWeight: "bold",
                    cursor: "pointer",
                    fontSize: "0.9rem"
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;