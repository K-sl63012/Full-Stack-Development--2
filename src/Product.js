import React  from 'react';

class Product extends React.Component 
{
    constructor() 
    {
        super();

        this.state={productName:""};
        this.updateProduct=this.updateProduct.bind(this);
    }
      updateProduct()

      {
        this.setState({productName:"Voltas"});
      }

      render()
      {
        return(
            <div>
                <h1>Your product: {this.state.productName}</h1>
                <button onClick={this.updateProduct}>Update</button>
            </div>

        )
    }    
    
}

export default Product;