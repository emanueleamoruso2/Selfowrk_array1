let arr=[32,56,89,3,2,65,39,103,567,1098,45];
let arr_descending=arr.sort((a,b)=> b-a);
console.log(...arr_descending); // con i tre puntini passo da array ai singoli valori ordinati in senso decrescente.

let arr_ascending=arr.sort((a,b)=>a-b);
console.log(...arr_ascending);