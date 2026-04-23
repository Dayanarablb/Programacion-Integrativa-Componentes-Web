class MiFooter extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode:"open"});
    }

    connectedCallback(){
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background: linear-gradient(90deg, #2c3e50, #000000);
                    color: white;
                    text-align: center;
                    padding: 25px;
                    border-top: 3px solid #3498db; /* Borde arriba para simetría */
                }
                p {
                    margin: 0;
                    font-size: 0.9rem;
                    opacity: 0.8;
                }
            </style>
            <footer>
                <p>© 2026 GALERÍA - Todos los derechos reservados</p>
                <p>Desarrollado con amor por Dayanara Bautista</p>
                <p>ESPE - Santo Domingo, Ecuador</p>
            </footer>
        `;
    }
}
customElements.define("mi-footer", MiFooter);