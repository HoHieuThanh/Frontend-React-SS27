import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { products } from "../data/products";
function ProductList() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Lấy từ khóa từ query (nếu có) để đồng bộ khi reload
  const initialKeyword = searchParams.get("search") || "";
  const [keyword, setKeyword] = useState(initialKeyword);

  // Khi nhấn Search → cập nhật URL
  const handleSearch = () => {
    navigate(`/products-list?search=${keyword}`);
  };

  // Cập nhật state khi query string trên URL đổi (khi reload trang)
  useEffect(() => {
    setKeyword(searchParams.get("search") || "");
  }, [searchParams]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product List</h2>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Nhập từ khóa..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "15px" }}>
        {products.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
            <h3>{p.name}</h3>
            <p>Giá: {p.price.toLocaleString()}đ</p>
            <p>{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
