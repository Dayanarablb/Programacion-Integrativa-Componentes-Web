class MiHeader extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode:"open"});
    }

    connectedCallback(){
        this.shadowRoot.innerHTML = `
            <style>
                header {
                    background: linear-gradient(90deg, #2c3e50, #000000);
                    color: white;
                    padding: 20px 15px;
                    text-align: center;
                    border-bottom: 3px solid #3498db; /* Detalle azul */
                }
                h1 {
                    margin: 0 0 15px 0;
                    font-size: 1.8rem;
                    letter-spacing: 1px;
                }
                nav {
                    display: flex;
                    justify-content: center;
                    gap: 20px;
                    flex-wrap: wrap;
                }
                a {
                    color: white;
                    text-decoration: none;
                    font-weight: 500;
                    transition: color 0.3s ease;
                }
                a:hover {
                    color: #3498db;
                }
            </style>
            <header>
                <h1>APLICACIÓN DE GALERÍA</h1>
                <nav>
                    <a href="#/">Inicio</a>
                    <a href="#/gallery">Galería</a>
                    <a href="#/direction">Dirección</a>
                    <a href="#/about">Sobre Mí</a>
                    <a href="#/contact">Contacto</a>
                </nav>
            </header>
        `;
    }
}
customElements.define("mi-header", MiHeader);