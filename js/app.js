import { valida } from './validacao.js';
const inputs = document.querySelectorAll('input');

inputs.forEach(function(input) { //seleciona todos os inputs e pra cada um deles
    input.addEventListener('blur', (evento) => { // cria um evento de perder foco 
       valida(evento); // envia para function valida o alvo do evento (que perdeu o foco)
    });
    input.addEventListener('input', (evento) => { // cria um evento de perder foco 
        debugger
        evento.preventDefault();
       valida(evento.target); // envia para function valida o alvo do evento (que perdeu o foco)
    });
});