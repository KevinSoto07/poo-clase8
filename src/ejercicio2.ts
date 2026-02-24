
//Apenas iba entendiendo como funcionaba pero ya no habia tiempo :(

import * as readline from "readline";

class sistemAutenticacion{
    private rl: readline.Interface;
    const usuarios = {usuario:string,contraseña:string,rol:string}
    
    constructor(){
        this.rl= readline.createInterface({
            input: process.stdin,
            output: process.stdout
        })
    }
    iniciar(): void{
        this.login();
    }
    login(): void{
        this.rl.question("Ingrese el nombre de usuario: ", (nombre: string) =>{
            const nombreUsuario = Boolean(nombre);
            this.rl.question("Ingrese su contraseña: ", (contraseña: string) =>{
                const contraseñaUsuario = Boolean(contraseña);
                this.validacionUsuario(nombreUsuario,contraseñaUsuario);
                this.cerrar();
            })
        })
    }
    validacionUsuario(nombreUsuario:boolean,contraseñaUsuario:boolean): void{
        if (nombreUsuario == true && contraseñaUsuario == true){
            console.log("El usuario es Administrador");
        }
    }
}    
