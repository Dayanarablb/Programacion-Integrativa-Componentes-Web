class MiAbout extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    padding: 40px;
                    line-height: 1.6;
                    color: #333;
                    max-width: 800px;
                    margin: 0 auto;
                }
                h1 {
                    color: #000;
                    text-align: center;
                    margin-bottom: 20px;
                }
                .bio-content {
                    background: #fff;
                    padding: 30px;
                    border-radius: 15px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
                    text-align: center; /* Centra el contenido horizontalmente */
                }
                
                /* Estilos para la foto circular */
                .profile-img {
                    width: 180px;
                    height: 180px;
                    border-radius: 50%; /* Hace la imagen circular */
                    object-fit: cover; /* Evita que la imagen se deforme */
                    margin: 0 auto 20px auto; /* Centra y da espacio abajo */
                    display: block;
                    border: 4px solid #3498db; /* Borde azul para combinar con el header */
                    box-shadow: 0 4px 10px rgba(0,0,0,0.2);
                }

                p {
                    text-align: justify; /* Mejora la legibilidad del texto */
                    margin-bottom: 15px;
                }
                span {
                    font-weight: bold;
                    color: #2c3e50;
                }
            </style>
            <div class="bio-content">
                <h1>Sobre Mí</h1>
                
                <img src="./images/yo.jpeg" alt="Foto de Dayanara" class="profile-img">
                
                <p>¡Hola! Soy <span>Dayanara Lisseth Bautista Bravo</span>, estudiante de la ESPE.</p>
                <p>Me apasiona el Diseño y la creacion de contenido con Inteligencia Artificial. A lo largo de mi vida, siempre me ha gustado explorar cómo funcionan las cosas por dentro, lo que me llevó al mundo de la programación y el diseño.</p>
                <p>En mi tiempo libre, me gusta descansar y ver peliculas con mis respectivas palomitas, pasar tiempo con mi familia y cocinar recetas de tiktok aunque no me salgan. Mi meta es convertirme en una ingeniera en Tecnologias de la Información y viajar por el mundo.</p>
            </div>
        `;
    }
}
customElements.define('mi-about', MiAbout);