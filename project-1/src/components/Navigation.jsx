const Navigation = () => {

    return (
        <nav className = "container">
        <div className = "logo">
           <img src = "/image/brand_logo.png"width = "100" height = "100" alt = "logo" />   
    </div>
  <ul>
    <li href = "#">MENU</li>
    <li href = "#">LOCATION</li>
    <li href = "#">ABOUT</li>
    <li href = "#">CONTACT</li>
    </ul>

    <button>Login</button>
     </nav>
    );

};

export default Navigation;