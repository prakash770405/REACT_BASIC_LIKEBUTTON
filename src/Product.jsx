import './Product.css'

export default Product;

function Product({ title, price, features, object }) {


    console.log(features);
    return (
        <div>
            <h5>This Is the product title {title} , price is {price >= 6 ? `actual price ${price} discount 10%` : `you have no disc on ${price}`} , an array  of {features}  and an object {object}  </h5>
        </div>
    )
}