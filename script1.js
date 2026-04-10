const cards = [
  {
    img: "https://picsum.photos/400/200?random=1",
    title: "Creativity",
    description: "Discover new tools and techniques to bring your digital art to life with our comprehensive workshops."
  },
  {
    img: "https://picsum.photos/400/200?random=2",
    title: "Outdoors",
    description: "Gear up for your next adventure with our curated selection of high-performance hiking and camping equipment."
  },
  {
    img: "https://picsum.photos/400/200?random=3",
    title: "Revolution",
    description: "Transform your living space with integrated AI technology designed to make your daily routine seamless."
  },
  {
    img: "https://picsum.photos/400/200?random=4",
    title: "Living",
    description: "Find balance and peace in a fast-paced world through our guided meditation sessions and wellness resources."
  }
];

var container = document.querySelector('#container');
var btn = document.querySelector('#btn');


btn.addEventListener("click", () => {
    cards.forEach((card, idx) => {

            let cardEle = document.createElement('div');
            cardEle.classList.add('card');
            let imgEle = document.createElement('img');
            imgEle.src = card.img;
            cardEle.appendChild(imgEle);

            let h2Ele = document.createElement('h2');
            h2Ele.innerHTML = card.title;
            cardEle.appendChild(h2Ele);

            let pEle = document.createElement('p');
            pEle.innerHTML = card.description;
            cardEle.appendChild(pEle);

            container.appendChild(cardEle);
        }

    )
})