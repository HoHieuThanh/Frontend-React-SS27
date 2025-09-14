import Header from "../components/Header"

function About() {
  return (
    <div>
        <Header/>
        <div style={{marginTop: '50px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px'}}>
        <h1>Giới thiệu về tôi</h1>
        <p>Xin chào! Tôi là Nguyễn Văn A, một nhà phát triển web đam mê với việc xây dựng các ứng dụng hiệu quả và thân thiện với người dùng.</p>
        <p><strong>Sở thích: </strong>Đọc sách, viết code và đi du lịch</p>
        <p><strong>Kỹ năng: </strong>JavaScript, React, Node.js</p>
        </div>
    </div>
  )
}

export default About