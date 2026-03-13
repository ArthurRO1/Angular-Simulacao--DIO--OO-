class Cardnews extends HTMLElement {
    constructor(){
        super();

        const shadow = this.attachShadow({ mode: "open" });
        shadow.appendChild(this.build());
        shadow.appendChild(this.styles());

    }

    build() {
        const componentRoot = document.createElement("div");
        componentRoot.setAttribute("class", "card");

        const cardleft = document.createElement("div");
        cardleft.setAttribute("class", "card_left");

        const autor = document.createElement("span");
        autor.textContent = "By" + (this.getAttribute("autor") || "By anonymous");

        const linktitle = document.createElement("a");
        linktitle.textContent = this.getAttribute("title");
        linktitle.href = this.getAttribute("link-url");

        const newscontent = document.createElement("p");
        newscontent.textContent = this.getAttribute("contet");

        cardleft.appendChild(autor);
        cardleft.appendChild(linktitle);
        cardleft.appendChild(newscontent);

        const cardright = document.createElement("div");
        cardright.setAttribute("class", "card_right");

        const newsimage = document.createElement("img");
        newsimage.src = this.getAttribute("photo") || "assets/Default_pfp.jpg"; 
        newsimage.alt = "foto da noticia"
        cardright.appendChild(newsimage);


        componentRoot.appendChild(cardleft);
        componentRoot.appendChild(cardright);

        return componentRoot
    }

    styles() {
        const style = document.createElement("style");
        style.textContent = `
                .card {
                    width: 80%;
                    display: flex;
                    flex-direction: row;
                    box-shadow: 9px 9px 27px 0px rgba(0,0,0,0.75);
                    -webkit-box-shadow: 9px 9px 27px 0px rgba(0,0,0,0.75);
                    -moz-box-shadow: 9px 9px 27px 0px rgba(0,0,0,0.75);
                    justify-content: space-between;
                }


                .card_left {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    padding-left: 10px;
                }

                .card_left > h1 {
                    margin-top: 15px;
                    font-size: 25px;
                }

                .card_left > p {
                    color: rgb(70, 70, 70);
                }

                .card_left > span {
                    font-weight: 400;
                }

        
        `;


    return style;
    }
}

customElements.define("card-news", Cardnews);