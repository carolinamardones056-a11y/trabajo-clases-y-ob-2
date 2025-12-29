class Sumatoria {
  constructor(base, salidaEl) {
    this.base = base;     
    this.salidaEl = salidaEl;

    this.n = 1;           
    this.total = 0;       
  
    this.imprimir(`Base inicial: ${this.base}`);
  }

  imprimir(texto) {
    const div = document.createElement("div");
    div.className = "linea";
    div.textContent = texto;
    this.salidaEl.appendChild(div);
  }

  
  sumar() {
    const termino = this.base + (this.n - 1);

    
    this.imprimir(`Sumando: ${termino}`);
    this.total += termino;
    this.imprimir(`Total acumulado: ${this.total}`);

    this.n += 1; 
}
}

document.addEventListener("DOMContentLoaded", () => {
  const salida = document.getElementById("salida");
  const btnSumar = document.getElementById("btnsumar");

  const baseRandom = Math.floor(Math.random() * 10) + 1;
  const obj = new Sumatoria(baseRandom, salida);

  btnSumar.addEventListener("click", () => {
    obj.sumar();
  });
});