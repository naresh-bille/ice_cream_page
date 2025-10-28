import "./Content1.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import React from "react";

class Content extends React.Component {
  stylesheet = {
    backgroundColor: "pink",
    width: "100%",
    height: "auto",
    //   margin: "auto",
  };

  render() {
    return (
    
        <div style={this.stylesheet}>
          <div style={{ textAlign: "center" }}>
            <p>NEW PRODUCT</p>

            <h2 style={{ color: "red" }}>The twist of healthy yogurt</h2>
            <p>
              The website template has been designed by freewebsites
              templates.com for you for free you can replace all this text your
              own text{" "}
            </p>
          </div>
        <Content1 />
        </div>

     
    );
  }
}

function Content1() {
  return (
  

      <div id="footer">
        <div>Products</div>
        <div>Our story</div>
        <div>Flavors</div>
        <div>Our location</div>
      </div>
  
  );
}
export default Content;
