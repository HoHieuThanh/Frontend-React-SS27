import { Link, useParams } from 'react-router-dom'
import { products } from '../data/data';

function Product() {
    const {id} = useParams();
    const user = products.find(product => product.id === Number(id));
  return (
    <div>
        <h1 style={{textAlign: 'center', padding: '40px', backgroundColor: 'blue', color: 'white', marginBottom: '40px'}}>Trang chi tiết sản phẩm</h1>
        <h2>Chi tiết sản phẩm</h2>
        {user ? (
            <div style={{marginTop: '40px'}}>
                <strong>{user.name}</strong>
                <p>Giá: ${user.price}</p>
                <p>Mô tả: {user.description}</p>
                <Link to={'/products'}>Quay lại danh sách sản phẩm</Link>
            </div>
        ) : (
            <h2>Sản phẩm không tồn tại!</h2>
        )}
    </div>
  )
}

export default Product