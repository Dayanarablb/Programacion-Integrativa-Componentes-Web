class MiDirection extends HTMLElement {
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
                    text-align: center;
                }
                .container {
                    background: #f9f9f9;
                    border-radius: 12px;
                    padding: 30px;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.05);
                    max-width: 500px;
                    margin: 0 auto;
                }
                h1 {
                    color: #000;
                    border-bottom: 2px solid #000;
                    padding-bottom: 10px;
                    display: inline-block;
                }
                p {
                    font-size: 1.1rem;
                    margin: 10px 0;
                }
            </style>
            <div class="container">
                <h1>Nuestra Dirección</h1>
                <p><strong>Ubicación:</strong> Luz de America</p>
                <p><strong>Institución:</strong> ESPE - Sede Santo Domingo</p>
                <p><strong>Horario:</strong> 07:00 AM - 13:00 PM</p>
            </div>
        `;
    }
}

customElements.define('mi-direction', MiDirection);