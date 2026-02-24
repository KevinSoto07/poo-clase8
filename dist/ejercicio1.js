"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readline = require("readline");
class aplicacionNota {
    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }
    iniciar() {
        this.ingresarNota();
    }
    ingresarNota() {
        this.rl.question("Ingrese la nota del alumno: ", (nota) => {
            const notaNumber = Number(nota);
            this.estadoAcademico(notaNumber);
            this.cerrar();
        });
    }
    estadoAcademico(notaNumber) {
        if (notaNumber >= 9 && notaNumber <= 10) {
            console.log("Excelente");
        }
        else if (notaNumber >= 7 && notaNumber <= 8.9) {
            console.log("Bueno");
        }
        else if (notaNumber >= 6 && notaNumber <= 6.9) {
            console.log("Regular");
        }
        else if (notaNumber < 6) {
            console.log("Reprobado");
        }
    }
    cerrar() {
        this.rl.close();
    }
}
const app = new aplicacionNota();
app.iniciar();
//# sourceMappingURL=ejercicio1.js.map