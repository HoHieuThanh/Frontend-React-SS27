import { Link, Outlet } from 'react-router-dom'

function Header() {
  return (
    <div>
        <ul style={{display: "flex", listStyleType: "none", padding: "10px", backgroundColor: "blue", color: "white", justifyContent: "space-around"}}>
            <li><Link style = {{textDecoration: "none", color: "white"}} to={"/"}>Home</Link></li>
            <li><Link style = {{textDecoration: "none", color: "white"}} to={"/about"}>About</Link></li>
            <li><Link style = {{textDecoration: "none", color: "white"}} to={"/contact"}>Contact</Link></li>
            <Outlet />
        </ul>
    </div>
  )
}

export default Header