import"./assets/modulepreload-polyfill-BTn-X1SE.js";import{S as o}from"./assets/vendor-C2qlyFi6.js";const p=[{preview:"https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?w=360",original:"https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?w=1260",description:"White and Black Long Fur Cat"},{preview:"https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?w=360",original:"https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?w=1260",description:"Orange and White Koi Fish"},{preview:"https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?w=360",original:"https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?w=1260",description:"Group of Horses Running"},{preview:"https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_640.jpg",original:"https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg",description:"Alpine Spring Meadows"},{preview:"https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_640.jpg",original:"https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg",description:"Nature Landscape"},{preview:"https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_640.jpg",original:"https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg",description:"Lighthouse Coast Sea"}],t=document.querySelector(".gallery"),i=p.map(e=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${e.original}">
          <img
            class="gallery-image"
            src="${e.preview}"
            alt="${e.description}"
          />
        </a>
      </li>
    `).join("");t.insertAdjacentHTML("beforeend",i);new o(".gallery a",{captionsData:"alt",captionPosition:"bottom",captionDelay:250});
//# sourceMappingURL=01-gallery.js.map
