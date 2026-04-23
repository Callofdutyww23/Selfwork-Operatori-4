let totaleGatti = 23;
let gattiPerFila = 5;

// Calcolo delle file complete
let numeroFile = Math.floor(totaleGatti / gattiPerFila);

// Calcolo dei gatti fuori (resto)
let gattiFuori = totaleGatti % gattiPerFila;

// Calcolo dei gatti mancanti per completare una nuova fila
let gattiMancanti;

if (gattiFuori === 0) {
    gattiMancanti = gattiPerFila;
} else {
    gattiMancanti = gattiPerFila - gattiFuori;
}

console.log(
    "Ci sono " + numeroFile +
    " file di gatti e ne mancano " + gattiMancanti +
    " per una nuova fila, con un avanzo di " + gattiFuori
);