let numeros=[2,3];

function llenar (numeros,elemento){
    //push
    numeros.push(elemento);


}
function recorrer (num){
    num.forEach(function(n){
        console.log(n);
    });
    return num;
}
llenar(numeros,4);
llenar(numeros,7);
llenar(numeros,10);
llenar(numeros,8);
llenar(numeros,9);
let resultado=recorrer(numeros);
console.log(resultado);