import { addCart } from "./actions.js";
const load = async () => await (await fetch("./js/catalogo.json")).json();
const productos = await load();
const container = document.querySelector("#listado");
container.innerHTML = null;

for (const producto of productos) {
  const item = document.createElement("li");
  item.setAttribute("data-type", producto.maquillaje);
  item.setAttribute("data-id", producto.id);
  item.innerHTML = `<picture><img src=assets/${producto.imagen} alt="foto del producto" ${producto.maquillaje} ${producto.nombre}"></picture>`;
  item.innerHTML += `<dl><dt>${producto.nombre}</dt><dd>${producto.descripcion}</dd></dl>`;
  item.innerHTML += `<p>${producto.maquillaje}</p>`;
  const itemActions = document.createElement("form");
  const btnAddCart = document.createElement("button");
  btnAddCart.setAttribute("type", "button");
  btnAddCart.innerHTML = `<svg
                height="200px"
                width="200px"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 64.00 64.00"
                xml:space="preserve"
                fill="#000000"
                stroke="#000000"
                stroke-width="0.00064"
              >
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  <style type="text/css">
                    .st0 {
                      fill: #c75c5c;
                    }
                    .st1 {
                      opacity: 0.2;
                    }
                    .st2 {
                      fill: #231f20;
                    }
                    .st3 {
                      fill: #ffffff;
                    }
                  </style>
                  <g id="Layer_1">
                    <g><circle class="st0" cx="32" cy="32" r="32"></circle></g>
                    <g class="st1">
                      <g>
                        <path
                          class="st2"
                          d="M50,31c-0.1-5.5-4.6-10.4-10.1-10.4c-3.2,0-6,1.7-7.9,4.1c-1.9-2.5-4.7-4.1-7.9-4.1c-5.5,0-10,4.9-10.1,10.4 h0c0,0,0,0.1,0,0.1c0,0,0,0,0,0.1c0,0.2,0,0.3,0,0.4c0.5,14.1,17.8,19.8,17.8,19.8S49.4,45.7,50,31.6c0-0.2,0-0.3,0-0.4 C50,31.2,50,31.1,50,31C50,31.1,50,31,50,31L50,31z"
                        ></path>
                      </g>
                    </g>
                    <g>
                      <g>
                        <path
                          class="st3"
                          d="M50,29c-0.1-5.5-4.6-10.4-10.1-10.4c-3.2,0-6,1.7-7.9,4.1c-1.9-2.5-4.7-4.1-7.9-4.1c-5.5,0-10,4.9-10.1,10.4 h0c0,0,0,0.1,0,0.1c0,0,0,0,0,0.1c0,0.2,0,0.3,0,0.4c0.5,14.1,17.8,19.8,17.8,19.8S49.4,43.7,50,29.6c0-0.2,0-0.3,0-0.4 C50,29.2,50,29.1,50,29C50,29.1,50,29,50,29L50,29z"
                        ></path>
                      </g>
                    </g>
                  </g>
                  <g id="Layer_2"></g>
                </g>
              </svg>`;
  btnAddCart.addEventListener("click", () => addCart(producto));
  itemActions.append(btnAddCart);
  item.append(itemActions);
  container.append(item);
}

const types = document.querySelectorAll("[name='maquillaje']");

types.forEach((type) =>
  type.addEventListener("input", (e) => {
    e.preventDefault();
    const { value } = e.target;
    let items = Array.from(container.querySelectorAll("li"));
    items.forEach((item) => (item.style.display = "flex"));
    if (value != "all") {
      items = items.filter((item) => item.dataset.type != value);
      items.forEach((item) => (item.style.display = "none"));
      return items;
    }
    return items;
  }),
);
