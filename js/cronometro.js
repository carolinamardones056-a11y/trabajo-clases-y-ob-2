class Cronometro {
    constructor() {
        this.inicio = Date.now();
    }
        obtenertiempotranscurrido(){
            const ms = Date.now() - this.inicio;
            const totalsegundos = Math.floor(ms/1000);
            const minutos = Math.floor(totalsegundos/60);
            const segundos = totalsegundos % 60;
            return {minutos, segundos};

        }
        mostrartiempo(elementosalida) {
            const {minutos, segundos} = this.obtenertiempotranscurrido();
            const mm = String(minutos).padStart(2,"0");
            const ss = String(segundos).padStart(2,"0");
            elementosalida.textContent = `${mm}:${ss}`;
        }
        reiniciar(){
            this.inicio = Date.now();
        }
}

document.addEventListener("DOMContentLoaded",() => {
    const contador = document.getElementById("contador");
    const mostrartiempo = document.getElementById("mostrartiempo");
    const reiniciar = document.getElementById("reiniciar");

    const cronometro = new Cronometro();
    mostrartiempo.addEventListener("click", () => {
        cronometro.mostrartiempo(contador);
    })
    reiniciar.addEventListener("click", () => {
        cronometro.reiniciar();
        contador.textContent = "00:00";
    })
})
