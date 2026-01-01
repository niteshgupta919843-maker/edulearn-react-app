import React from 'react'



import "./Navbar.css";
import { Link } from 'react-router-dom';



export const Navigation = () => {
  return (
    <>
    
     <div className="container">
      <div className="header">
       <div className="logo">
   EduLearn
 
</div>
 

        {/* <div className="logo"> EduLearn</div> */}
       
         
          <div className="nav-links">
            <ul>
              <li><Link to={'/'}> Home </Link></li>
              <li> <Link to={'/course'}>Course</Link> </li>
              <li><Link to={'/about'}> About</Link> </li>
              <li><Link to={'/contact'}> Contact </Link></li>              
            </ul>
          </div>
        <div className="auth-buttons">
  <Link to="/login" className="login-btn">Login</Link>
<Link to="/signup" className="sign-btn">Sign Up</Link>

</div>

      </div>

      
     </div>
    </>
  )
}


