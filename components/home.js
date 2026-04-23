class MiHome extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                    padding: 40px 20px;
                    color: #333;
                    background-color: #f4f7f6; /* Fondo gris muy claro para contraste */
                }
                
                /* Contenedor para centrar la imagen y el texto */
                .home-container {
                    max-width: 800px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                }

                h1 {
                    font-size: 2.8rem;
                    color: #2c3e50; /* Color azul oscuro de tu degradado */
                    margin-bottom: 10px;
                }
                
                h2 {
                    font-size: 1.5rem;
                    color: #3498db; /* Color azul brillante para subtítulo */
                    margin-bottom: 25px;
                    font-weight: normal;
                }

                /* Estilos para la imagen única de comida */
                .hero-image {
                    width: 100%;
                    max-width: 600px;
                    height: auto;
                    border-radius: 15px; /* Bordes redondeados */
                    box-shadow: 0 10px 20px rgba(0,0,0,0.15); /* Sombra suave */
                    margin-bottom: 30px;
                    border: 4px solid #fff; /* Borde blanco estilo foto */
                }

                p {
                    font-size: 1.2rem;
                    max-width: 650px;
                    line-height: 1.8;
                    margin-bottom: 20px;
                    text-align: justify; /* Texto justificado para mejor lectura */
                }

                /* Estilo para resaltar palabras clave */
                .highlight {
                    font-weight: bold;
                    color: #2c3e50;
                }
            </style>
            
            <div class="home-container">
                <h1>Bienvenido!</h1>
                <h2>Rincón Gastronómico del Ecuador</h2>
                
                <img src="https://edu-ibt.com/wp-content/uploads/platos-tipicos-ecuador.webp" 
                     alt="Variedad de platos típicos ecuatorianos" 
                     class="hero-image">
                
                <p>
                    Te invitamos a un viaje culinario a través de los <span class="highlight">sabores auténticos del Ecuador</span>. Desde los frescos ceviches de la costa hasta los reconfortantes locros de la sierra, nuestra galería celebra la rica diversidad de la cocina ecuatoriana.
                </p>
                <p>
                    Utiliza el menú de navegación para explorar las imágenes detalladas de cada plato y descubrir la historia y los ingredientes que hacen que cada bocado sea una experiencia única. ¡Buen provecho!
                </p>
            </div>
        `;
    }
}

customElements.define('mi-home', MiHome);