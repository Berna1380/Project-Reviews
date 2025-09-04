//Importa Componente Review//
import Review from "./components/Review";
//Importa estilos//
import "./App.css";

function App() {
  return (
    <div className="App">
      {/*Contenedor Principal de la App*/}
      <div className="contenerdor-principal">
        <h1>Movie Reviews</h1>
        {/*Importa el componente Review*/}
        {/*Review 1 Back to the future*/}
        <Review
          imagen="1.jpeg"
          movie="Back to the Future"
          calificacion="⭐⭐⭐⭐⭐ 5/5"
          review='"Back to the Future" es una película clásica de ciencia ficción y comedia que combina viajes en el tiempo, personajes entrañables y una trama emocionante. La química entre Marty McFly y el Dr. Emmett Brown es inolvidable, y la historia mantiene al espectador entretenido de principio a fin. Es una obra imprescindible para los amantes del cine.'
        />
        {/*Review 2 Planet of Apes*/}
        <Review
          imagen="2.jpg"
          movie="Planet of the Apes"
          calificacion="⭐⭐⭐⭐ 4/5"
          review='"Planet of the Apes" es una película icónica de ciencia ficción que explora temas profundos como la humanidad, el poder y la evolución. Su atmósfera intrigante y el giro final sorprendente la convierten en una experiencia memorable. Es una obra que invita a la reflexión y sigue siendo relevante décadas después de su estreno.'
        />
        {/*Review 3 Alien: Romulus*/}
        <Review
          imagen="3.jpg"
          movie="Alien: Romulus"
          calificacion="⭐⭐⭐⭐ 4/5"
          review='"Alien: Romulus" revitaliza la franquicia con una atmósfera intensa y aterradora. La película destaca por su diseño visual oscuro, efectos especiales impactantes y una narrativa que mantiene la tensión desde el inicio. Es una experiencia emocionante para los fanáticos del terror y la ciencia ficción, respetando el legado de la saga original.'
        />
      </div>
    </div>
  );
}

export default App;
