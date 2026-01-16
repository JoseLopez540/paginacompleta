const iconos = ["🌐","🎨","🧠","🖥️","📱","🔧","🌐","🎨","🧠","🖥️","📱","🔧"];
let tablero = document.getElementById("tablero");
let seleccion = [];
let bloqueado = false;

function iniciarMemoria(){
    tablero.innerHTML = "";
    seleccion = [];
    bloqueado = false;

    const mezclados = iconos.sort(() => 0.5 - Math.random());

    mezclados.forEach(icono => {
        const carta = document.createElement("div");
        carta.className = "carta";
        carta.textContent = "❓";
        carta.dataset.icono = icono;
        carta.onclick = () => seleccionarCarta(carta);
        tablero.appendChild(carta);
    });
}

function seleccionarCarta(carta){
    if(bloqueado || carta.classList.contains("abierta")) return;

    carta.textContent = carta.dataset.icono;
    carta.classList.add("abierta");
    seleccion.push(carta);

    if(seleccion.length === 2){
        bloqueado = true;
        setTimeout(verificarPar, 800);
    }
}

function verificarPar(){
    const [c1, c2] = seleccion;
    if(c1.dataset.icono === c2.dataset.icono){
        c1.classList.add("correcta");
        c2.classList.add("correcta");
    }else{
        c1.textContent = "❓";
        c2.textContent = "❓";
        c1.classList.remove("abierta");
        c2.classList.remove("abierta");
    }
    seleccion = [];
    bloqueado = false;
}

function reiniciarMemoria(){
    iniciarMemoria();
}

iniciarMemoria();
document.addEventListener("DOMContentLoaded", ()=>{
    const form = document.getElementById("formDisenoWeb");
    const toast = document.getElementById("toast");

    if(form){
        form.addEventListener("submit", e=>{
            e.preventDefault();
            toast.style.display = "block";
            setTimeout(()=> toast.style.display = "none", 3000);
            form.reset();
        });
    }
});
