//Permite utilizar todo el poder de React//
import React from "react";
//Importa estilos//
import '../css/Review.css';

//Define el componente//
function Review(props) {
  //Todas las funciones deben de retornar algo//
  return (
    //Este componente debe de tener una clase especifica//
    <div className='contenedor-review'>
      {/*Forma de importar imagenes en React*/} 
      <img
       className='imagen-review' 
       src={require(`../img/movie-img-${props.imagen}`)}
       alt={`Imagen de la pelicula ${props.movie}`} />
       {/*Contenido del review*/}
       <div className='contenido-review'>
        <p className='titulo-review'>{props.movie}</p>
        <p className='calificacion'>{props.calificacion}</p>
        <p className='review-full'>
          {props.review}
        </p>
       </div>
    </div>
  );
}
//Permite utilizar el componente en otros (Importacion por defecto)//
export default Review;