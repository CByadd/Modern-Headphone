


fetch('/data/data.json')
  .then(response => response.json())
  .then(data => {
    const productsContainer = document.getElementById('products-container');
    data.forEach(product => {
      const productDiv = document.createElement('div');
      productDiv.classList.add('product');

      const img = document.createElement('img');
      img.src = product.profilePic;
      productDiv.appendChild(img);

      const namePara = document.createElement('h1');
      namePara.textContent = product.name;
      productDiv.appendChild(namePara);
     

      const specsPara = document.createElement('p');
      specsPara.textContent = product.specs;
      productDiv.appendChild(specsPara);

      const pricePara = document.createElement('h2');
      pricePara.textContent = product.price;
      productDiv.appendChild(pricePara);

      productsContainer.appendChild(productDiv);
    });
  })
  .catch(error => console.error('Error fetching data:', error));

fetch('/data/data1.json')
  .then(response => response.json())
  .then(data => {
    const productsContainer = document.getElementById('products-container1');
    data.forEach(product => {
      const productDiv = document.createElement('div');
      productDiv.classList.add('product');

      const img = document.createElement('img');
      img.src = product.profilePic;
      productDiv.appendChild(img);

      const namePara = document.createElement('h1');
      namePara.textContent = product.name;
      productDiv.appendChild(namePara);
     

      const specsPara = document.createElement('p');
      specsPara.textContent = product.specs;
      productDiv.appendChild(specsPara);

      const pricePara = document.createElement('h2');
      pricePara.textContent = product.price;
      productDiv.appendChild(pricePara);

      productsContainer.appendChild(productDiv);
    });
  })
  .catch(error => console.error('Error fetching data:', error));

  const mainContainer = document.getElementById('mainContainer');
const slideDiv = document.getElementById('slideDiv');
let isDivVisible = false;

function checkScroll() {
    const scrollPosition = window.scrollY || window.pageYOffset;

    if (scrollPosition >= mainContainer.offsetTop && !isDivVisible) {
        slideDiv.classList.add('show');
        isDivVisible = true;
    } else if (scrollPosition < mainContainer.offsetTop && isDivVisible) {
        slideDiv.classList.remove('show');
        isDivVisible = false;
    }
}

window.addEventListener('scroll', checkScroll);

const revealText = gsap.utils.toArray(".reveal-text");

// Define the text reveal animation
revealText.forEach((head) => {
  const splitText = new SplitText(head, { type: "chars" });
  const chars = splitText.chars;

  gsap.from(chars, {
    duration: 1.5,
    y: 100,
    stagger: 0.05,
    ease: "power3.out",
    opacity: 0,
    scale: 0,
    transformOrigin: "center",
  });
});