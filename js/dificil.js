//Declaración de variables
let cartas = [
    'imagenes/corazon.jpg','imagenes/trebol.jpg','imagenes/cuadrado.jpg','imagenes/circulo.jpg',
    'imagenes/corazon.jpg','imagenes/trebol.jpg','imagenes/cuadrado.jpg','imagenes/circulo.jpg',
    'imagenes/perro.jpg','imagenes/diamante.jpg','imagenes/flor.jpg','imagenes/musica.jpg',
    'imagenes/perro.jpg','imagenes/diamante.jpg','imagenes/flor.jpg','imagenes/musica.jpg',
    'imagenes/arcoiris.jpeg','imagenes/estrella.jpg','imagenes/gato.png','imagenes/luna.jpg',
    'imagenes/arcoiris.jpeg','imagenes/estrella.jpg','imagenes/gato.png','imagenes/luna.jpg',
    'imagenes/rana.jpg','imagenes/manzana.jpg','imagenes/lapiz.jpg','imagenes/naranja.jpeg',
    'imagenes/rana.jpg','imagenes/manzana.jpg','imagenes/lapiz.jpg','imagenes/naranja.jpeg',
    'imagenes/panda.png','imagenes/panda.png','imagenes/batido.jpg','imagenes/batido.jpg',
    'imagenes/abeja.jpg', 'imagenes/cohete.jpg', 'imagenes/dragon.jpg', 'imagenes/elefante.jpg',
    'imagenes/abeja.jpg', 'imagenes/cohete.jpg', 'imagenes/dragon.jpg', 'imagenes/elefante.jpg',
    'imagenes/enfadado.jpg', 'imagenes/galleta.jpg', 'imagenes/hada.jpg', 'imagenes/jirafa.jpg',
    'imagenes/enfadado.jpg', 'imagenes/galleta.jpg', 'imagenes/hada.jpg', 'imagenes/jirafa.jpg',
    'imagenes/loro.jpg', 'imagenes/nube.jpg', 'imagenes/pera.jpg', 'imagenes/pizza.jpg',
    'imagenes/loro.jpg', 'imagenes/nube.jpg', 'imagenes/pera.jpg', 'imagenes/pizza.jpg',
    'imagenes/sandia.jpg', 'imagenes/sandia.jpg', 'imagenes/vaca.jpg', 'imagenes/vaca.jpg'
];

var imagenes = barajar(cartas);
var intentos = 0;
var reveladas = [];
var aciertos = 0;
var segundos = 0;
var cronometro; 
var bloqueado = false;
var acertadas = [];
var jugando = false; 

//Funciones predefinidas
function barajar(cartas){
    for (let i = 0; i < cartas.length; i++) {
        let j = Math.floor(Math.random() * (i + 1));
        [cartas[i], cartas[j]] = [cartas[j], cartas[i]];
    }
    return cartas;
}

function revelar(id){
    document.getElementById(id).innerHTML = `<img src="${imagenes[id-1]}">`;
}

//Añadir botón y funcionalidades por cada imagen con un bucle
for (let i = 1; i <= 64; i++) {
    document.getElementById(i).addEventListener("click", function(){
        if (bloqueado || reveladas.some(carta => carta[0] == i  || acertadas.includes(i))) return;
        revelar(i);
        reveladas.push([i, imagenes[i-1]]);
        intentos = reveladas.length;
        if(!jugando){
            cronometro = setInterval(() => {
                segundos++

                minutosFinal = Math.floor(segundos/60);
                segundosFinal = segundos%60;

                let mins = minutosFinal < 10 ? "0" + minutosFinal : minutosFinal;
                let secs = segundosFinal < 10 ? "0" + segundosFinal : segundosFinal;

            document.getElementById("tiempo").textContent = `${mins}:${secs}`;

            if(segundos >= 420){
                clearInterval(cronometro);
                bloqueado = true;
                document.getElementById("div1").innerHTML = `<H3>¡Se ha acabado el tiempo, perdiste!</H3>`
            }

            }, 1000);
        }       
        jugando = true;

        if(intentos == 2){
            bloqueado = true;
            const [primera, segunda] = reveladas;

            if(primera[1] == segunda[1]){
                reveladas = [];
                intentos = 0;
                bloqueado = false;
                acertadas.push(primera[0], segunda[0]);
                aciertos++;
                if(aciertos == 32){
                    let mins = minutosFinal < 10 ? "0" + minutosFinal : minutosFinal;
                    let secs = segundosFinal < 10 ? "0" + segundosFinal : segundosFinal;
                    clearInterval(cronometro);
                    if(mins < 1){
                        document.getElementById('div1').innerHTML += `<h3>¡Felicidades, has completado el juego en ${secs} segundos!</h3>`;
                    } else if (mins == 1){
                        document.getElementById('div1').innerHTML += `<h3>¡Felicidades, has completado el juego en ${mins} minuto con ${secs} segundos!</h3>`;
                    } else {
                        document.getElementById('div1').innerHTML += `<h3>¡Felicidades, has completado el juego en ${mins} minutos con ${secs} segundos!</h3>`;
                    }
                }
            } else {
                setTimeout(() => {
                    document.getElementById(primera[0]).innerHTML = `<img src="imagenes/carta.png">`;
                    document.getElementById(segunda[0]).innerHTML = `<img src="imagenes/carta.png">`;
                    reveladas = [];
                    intentos = 0;
                    bloqueado = false;
                }, 600);
            }
        }
    });
}
document.getElementById("reiniciar").addEventListener("click", ()=>{
    location.reload();
})