
import  './Header.css'
import Image from './Image.jsx'
function Header(){
  


    return(
    <>
        
     <div className='container'  >
       <div className='head'>
       <h1 >Freeeze</h1>
       </div>


    <div id='items'>
        <div>Home</div>
        <div>About</div>
        <div>Blog</div>
        {/* <li>Blog</li> */}
        <div>Services</div>
        {/* <li>Contact</li> */}
    <div>Contact</div>
    </div>


</div>

<Image />
 </>   

)
}


export default Header;