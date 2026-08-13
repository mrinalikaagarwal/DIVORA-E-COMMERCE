import { useEffect, useState } from "react";
import API from "../api/axios";
import ProductCard from "./ProductCard";


function FeaturedProducts(){


    const [products,setProducts] = useState([]);



    useEffect(()=>{

        fetchProducts();

    },[]);




    const fetchProducts = async()=>{

        try{

            const res = await API.get("/products");


            console.log(
                "FEATURED PRODUCTS:",
                res.data
            );


            setProducts(res.data.slice(0,3));


        }
        catch(error){


            console.log(
                "FEATURED ERROR:",
                error.response?.data || error.message
            );


        }

    };





    return(


        <section className="py-16 bg-white">


            <div className="max-w-7xl mx-auto px-6">



                <h2 className="text-3xl font-bold text-center">
                    Featured Products
                </h2>



                <p className="text-center text-gray-600 mt-3">
                    Premium quality pooja items for your rituals
                </p>





                {
                    products.length === 0 ? (


                        <h2 className="text-center mt-10">
                            No Products Found
                        </h2>



                    ):(



                        <div className="grid md:grid-cols-3 gap-8 mt-10">


                            {

                                products.map((product)=>(


                                    <ProductCard

                                    key={product.id}

                                    product={product}

                                    />


                                ))

                            }


                        </div>



                    )
                }




            </div>


        </section>


    )


}



export default FeaturedProducts;