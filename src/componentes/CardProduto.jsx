

export default function CardProduto({imagem}){
return(
    <div>
         <a href="https://www.imdb.com/pt/list/ls527871019/">
                <div class="design_item">
                    <div class="design_imagem">
                        {console.log(imagem)}
                        <img src={imagem} alt=""/>
                    </div>
                </div>
            </a>   
    </div>
)
}