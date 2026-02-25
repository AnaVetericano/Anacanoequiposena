// funcion map copia arreglo
let empleados=[]

function llenar(emple,elementos){
    emple.push(elementos)
    }


function recorrer(emp){
    emp.forEach((e)=>{ 
        console.log(e)
    })
    return emp;

}

function copia(emp){
   let nuevoemp=emp.map((e)=>{
        return e*2;

    })
    return nuevoemp

}

llenar(empleados,2);
llenar(empleados,5);
llenar(empleados,3);
llenar(empleados,8);
llenar(empleados,3);
llenar(empleados,9);
llenar(empleados,3);
llenar(empleados,8);
llenar(empleados,2);
llenar(empleados,1);
let resultado=recorrer(empleados);
console.log(resultado);
let copiecita=copia(empleados);
console.log(copiecita);