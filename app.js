const flotante = document.querySelector('#flotante');
const cuadro = document.querySelector('#cuadro');
const equis = document.querySelector('#equis');
const sig = document.querySelector('#sig');
const ant = document.querySelector('#ant');
const imgPrincipal = document.querySelector('#imgprincipal');
const fath = document.querySelector('#fath');
const miniaturas = document.querySelectorAll('.min');  

let imagenes = ["img1.jpg", "img2.jpg"];  
let indiceActual = 0;


function mostrarLightbox() {
    flotante.style.top = '0';
    mostrarImagen();  // Muestra la imagen en el lightbox
}


function ocultarLightbox() {
    flotante.style.top = '-100vh';
}


function mostrarImagen() {
    imgPrincipal.src = imagenes[indiceActual];  
}


function siguiente() {
    indiceActual++;
    if (indiceActual >= imagenes.length) {
        indiceActual = 0;  
    }
    mostrarImagen();  
}

function anterior() {
    indiceActual--;
    if (indiceActual < 0) {
        indiceActual = imagenes.length - 1; 
    }
    mostrarImagen();  // Muestra la imagen anterior
}

// Manejar el clic en las miniaturas
miniaturas.forEach((miniatura, index) => {
    miniatura.addEventListener('click', () => {
        indiceActual = index;  
        mostrarLightbox();  
    });
});


equis.addEventListener('click', ocultarLightbox);


cuadro.addEventListener('click', ocultarLightbox);


sig.addEventListener('click', siguiente);


ant.addEventListener('click', anterior);


