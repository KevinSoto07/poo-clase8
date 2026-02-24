import * as readline from "readline";

class aplicacionNota{
    private rl: readline.Interface;
    constructor(){
        this.rl= readline.createInterface({
            input: process.stdin,
            output: process.stdout
        })
    }
    iniciar(): void{
        this.ingresarNota();
    }
    ingresarNota(): void{
        this.rl.question("Ingrese la nota del alumno: ", (nota:string)=>{
            const notaNumber = Number(nota);
            this.estadoAcademico(notaNumber);
            this.cerrar();
        })
    }
    estadoAcademico(notaNumber: number): void{
        if (notaNumber >= 9 && notaNumber <= 10) {
            console.log("Excelente");
        } else if (notaNumber >=7 && notaNumber <= 8.9){
            console.log("Bueno");
        } else if (notaNumber >= 6 && notaNumber <= 6.9){
            console.log("Regular");
        } else if (notaNumber < 6){
            console.log("Reprobado");
        }
    }
    cerrar(): void{
        this.rl.close();
    }
}    
const app = new aplicacionNota();
app.iniciar();