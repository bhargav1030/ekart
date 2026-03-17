import ProductCard from "./productCard";


const products = [
  {
    id:1,
    title:"iPhone",
    price:80000,
    image:"https://via.placeholder.com/200"
  },
  {
    id:2,
    title:"Laptop",
    price:50000,
    image:"https://via.placeholder.com/200"
  },
  {
    id:3,
    title:"Shoes",
    price:3000,
    image:"https://via.placeholder.com/200"
  }
];

const Home = () => {

  return (
    <div className="row g-4">

      {products.map((product)=>(
        <div className="col-md-4">
          <ProductCard product={product}/>
        </div>
      ))}

    </div>
  );
};

export default Home;