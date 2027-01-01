import { useState } from "react";
import "./App.css";

function App() {

    const [search, setSearch] = useState("");
    const [products, setProducts] = useState([]);

    function handleSearch(e) {

        let value = e.target.value;

        setSearch(value);

        if (value == "") {
            setProducts([]);
        }
        else {

            fetch("http://localhost:3000/products/search?search=" + value)
            .then(function(res) {
                return res.json();
            })
            .then(function(data) {
                setProducts(data);
            })
            .catch(function(error) {
                console.log(error);
            });

        }

    }

    function selectProduct(name) {

        setSearch(name);
        setProducts([]);

    }

    return (

        <div className="container">

            <h1>Smart Shopping</h1>

            <div className="search-box">

                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={handleSearch}
                />

                <button>Search</button>

            </div>

            <div className="suggestions">

                {products.map(function(product) {

                    return (

                        <div
                            className="product"
                            key={product._id}
                            onClick={function() {
                                selectProduct(product.name);
                            }}
                        >

                            <span>{product.name}</span>

                            <span>₹{product.price}</span>

                        </div>

                    );

                })}

            </div>

        </div>

    );

}

export default App;
