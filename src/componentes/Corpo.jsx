import { useEffect, useState } from "react";
import CardProduto from "./CardProduto";

export default function Corpo(){
    let [produtos,setProdutos] = useState([])

    async function buscarProdutos(){
        const response = await fetch(`https://dummyjson.com/products?skip=30&limit=10`);
        const data = await response.json()
        const produtos = data.products;
        console.log(data.products);
        setProdutos (produtos)    
      }
    useEffect(()=>{
        buscarProdutos();
      },[])

return (
    <div class="produtos">
    {
        produtos.map((produtoActual)=>(
            <CardProduto imagem={produtoActual.images[0]} />
        ))
    }
    </div>
)
}

