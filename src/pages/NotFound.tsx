import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div style={{ 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center", 
      height: "100vh",
      gap: "20px"
    }}>
      <h2>Trang bạn tìm không tồn tại.</h2>
      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => navigate("/")}>Quay về trang chủ</button>
        <button onClick={() => navigate(-1)}>Quay lại</button>
      </div>
    </div>
  );
}

export default NotFound;
