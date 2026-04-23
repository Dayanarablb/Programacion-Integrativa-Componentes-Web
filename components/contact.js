class MiContact extends HTMLElement {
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
                .contact-card {
                    display: inline-block;
                    background: #f0ebebcc;
                    color: black;
                    padding: 30px;
                    border-radius: 20px;
                    min-width: 300px;
                }
                h1 { margin-bottom: 20px; }
                .item {
                    margin: 15px 0;
                    font-size: 1.1rem;
                }
                a {
                    color: #4da6ff;
                    text-decoration: none;
                }
                a:hover { text-decoration: underline; }
            </style>
            <div class="contact-card">
                <h1>¡Contactame o sigueme en mis redes sociales!</h1>
                <div class="item">📞 <strong>Teléfono:</strong> +593 99 208 8912</div>
                <div class="item">📧 <strong>Email:</strong> dlbautista1@espe.edu.ec</div>
                <div class="item">🌐 <strong>Facebook:</strong>
                <a href="https://www.facebook.com/share/1CTXiXKWAW/" target="_blank">
                https://www.facebook.com/share/1CTXiXKWAW/ </a> /div>
                <div class="item">📸 <strong>Instagram:</strong> <a href="https://www.instagram.com/dayanarablb/" target="_blank">@dayanarablb</a></div>
            </div>
        `;
    }
}
customElements.define('mi-contact', MiContact);