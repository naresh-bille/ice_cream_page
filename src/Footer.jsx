import './footer.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
function Footer() {
    return(
        <>
        <div className='footer'>


            {/* <h2>This is a foooter Component</h2> */}

<div className='icons'>
<div  className='box'><i class="bi bi-facebook"></i></div>
<div   className='box' ><i class="bi bi-twitter"></i></div>
<div   className='box'><i class="bi bi-google"></i></div>     
<div  className='box'><i class="bi bi-pinterest"></i></div>


</div>

        <p  style={{textAlign:'center',color:'white'}}>&copy; 2023 Freeeze. All Rights Reserved.</p>
            </div>
        
        
        </>
    )
}

export default Footer;