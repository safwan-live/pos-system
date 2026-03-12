import { useState } from "react";
import "./App.css";

function App() {

  const products = [
    { id: 1, name: "Burger", price: 300 },
    { id: 2, name: "Pizza", price: 800 },
    { id: 3, name: "Fries", price: 200 },
    { id: 4, name: "Cold Drink", price: 150 }
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {

    const existing = cart.find(item => item.id === product.id);

    if(existing){
      setCart(
        cart.map(item =>
          item.id === product.id
          ? {...item, qty: item.qty + 1}
          : item
        )
      );
    }else{
      setCart([...cart, {...product, qty:1}]);
    }
  };

  const increaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id ? {...item, qty:item.qty + 1} : item
    ));
  };

  const decreaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id ? {...item, qty:item.qty - 1} : item
    ).filter(item => item.qty > 0));
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce((sum,item)=>sum + item.price * item.qty,0);

  return (
    <div className="container">

      <h1>POS System</h1>

      <div className="main">

        <div className="products">

          <h2>Products</h2>

          {products.map(product => (
            <div className="product" key={product.id}>
              {product.name} - Rs {product.price}
              <button onClick={()=>addToCart(product)}>Add</button>
            </div>
          ))}

        </div>

        <div className="cart">

          <h2>Cart</h2>

          {cart.map(item => (
            <div key={item.id}>

              {item.name} - Rs {item.price}

              <div>

                <button onClick={()=>decreaseQty(item.id)}>-</button>
                {item.qty}
                <button onClick={()=>increaseQty(item.id)}>+</button>

                <button onClick={()=>removeItem(item.id)}>Remove</button>

              </div>

            </div>
          ))}

          <h3>Total: Rs {total}</h3>

        </div>

      </div>

    </div>
  );
}

export default App;