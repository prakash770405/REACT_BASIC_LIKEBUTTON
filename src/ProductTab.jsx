  
import Product from "./Product";
export default ProductTab;


    let options=[ "class" , "school" , "room" ];
    let obj={
        name:"ram",
        class:2,
        rollno:1
    }
    console.log(`${options}`);

    const opt=options.map((index)=> <li>{index}</li> )


  function ProductTab(){
 return(
    <>
    <Product price="100" title="copy" features={  opt[0]}  object={obj.name}/>
    <Product price="10" title="pen" features={opt[1]} object={obj.class}/>
    <Product price="5" title="eraser" features={opt[2]} object={obj.rollno}/>
    </>
 )
  }