import Header from "../components/Header"

function Contact() {
  return (
    <div>
        <Header/>
        <div style={{marginTop: '50px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px'}}>

        <h1>Thông tin liên hệ</h1>
        <p>Email: nva@gmail.com</p>
        <p>Số điện thoại: 0123456789</p>
        </div>
    </div>
  )
}

export default Contact