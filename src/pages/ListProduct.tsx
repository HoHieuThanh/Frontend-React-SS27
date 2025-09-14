import { Link } from "react-router-dom";
import { products } from "../data/data";


function ListProduct() {
  return (
    <div>
        <h1 style={{textAlign: 'center', padding: '40px', backgroundColor: 'blue', color: 'white', marginBottom: '40px'}}>Trang chi tiết sản phẩm</h1>
        <h2>Danh sách sản phẩm</h2>
        <ul style={{listStyleType: 'none', display: 'flex', flexWrap: 'wrap', gap: '20px', padding: 0, marginTop: '40px'}}>
            {products.map(product => (
                <li key={product.id} style={{border: '1px solid #ccc', padding: '20px', width: '200px', marginBottom: '20px'}}>
                    <h3>{product.name}</h3>
                    <p>Price: ${product.price}</p>
                    <Link to={`/products/${product.id}`}>
                        Xem chi tiết
                    </Link>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default ListProduct