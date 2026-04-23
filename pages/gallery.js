class GaleriaImagenes extends HTMLElement {
    constructor(){
        super();
        this.attachShadow({mode:"open"});
    }

    connectedCallback(){
        // Datos de platos típicos ecuatorianos
        const elementos = [
            {
                src: "https://www.laylita.com/recetas/wp-content/uploads/2008/02/El-mejor-ceviche-de-camaron-ecuatoriano-640x480.jpg",
                titulo: "Encebollado",
                descripcion: "Sopa de pescado emblemática de la costa, servida con yuca y curtido."
            },
            {
                src: "https://www.laylita.com/recetas/wp-content/uploads/2008/02/El-mejor-ceviche-de-camaron-ecuatoriano-640x480.jpg",
                titulo: "Ceviche de Camarón",
                descripcion: "Camarones frescos en salsa de cítricos, tomate y cebolla."
            },
            {
                src: "https://www.laylita.com/recetas/wp-content/uploads/2008/02/El-mejor-ceviche-de-camaron-ecuatoriano-640x480.jpg",
                titulo: "Fritada",
                descripcion: "Cerdo cocinado en su propia grasa, acompañado de mote, maduro y llapingachos."
            },
            {
                src: "https://www.laylita.com/recetas/wp-content/uploads/2008/02/El-mejor-ceviche-de-camaron-ecuatoriano-640x480.jpg",
                titulo: "Locro de Papa",
                descripcion: "Sopa cremosa de papas con queso y aguacate, un clásico de la sierra."
            },
            {
                src: "https://www.laylita.com/recetas/wp-content/uploads/2008/02/El-mejor-ceviche-de-camaron-ecuatoriano-640x480.jpg",
                titulo: "Bolón de Verde",
                descripcion: "Plátano verde frito y majado, relleno de queso o chicharrón."
            },
            {
                src: "https://www.laylita.com/recetas/wp-content/uploads/2008/02/El-mejor-ceviche-de-camaron-ecuatoriano-640x480.jpg",
                titulo: "Seco de Chivo",
                descripcion: "Estofado tradicional de chivo servido con arroz amarillo y maduro frito."
            }
        ];
        
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    padding: 40px 20px;
                    background-color: #f4f7f6;
                }
                .header-gallery {
                    text-align: center;
                    margin-bottom: 30px;
                }
                .header-gallery h2 {
                    color: #2c3e50;
                    font-size: 2rem;
                    border-bottom: 2px solid #3498db;
                    display: inline-block;
                    padding-bottom: 10px;
                }
                .galeria {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                    gap: 30px;
                    max-width: 1200px;
                    margin: 0 auto;
                }
            </style>
            
            <div class="header-gallery">
                <h2>Sabores del Ecuador</h2>
            </div>

            <div class="galeria">
                ${elementos.map((elemento) => `
                    <mi-card 
                        src="${elemento.src}"
                        titulo="${elemento.titulo}"
                        descripcion="${elemento.descripcion}"
                    ></mi-card>
                `).join("")}
            </div>
        `;
    }
}

customElements.define("galeria-imagenes", GaleriaImagenes);