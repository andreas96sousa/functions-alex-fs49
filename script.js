// function calcularMedia(num1, num2, num3) {
//   return (num1 + num2 + num3) / 3;
// }
// // document.writeln(calcularMedia(7, 8, 9));

// function verificarIdade(idade) {
//   if (!isNaN(idade)) {
//     if (idade >= 18) {
//       return document.writeln("Vc é maior de idade");
//     }
//     return document.writeln("Vc é menor de idade");
//   }

//   return document.writeln("Idade Inválida");
// }

// verificarIdade("99q");

function contarAte(num) {
    body.innerHTML = ``;
  if (num < 10 || isNaN(num)) {
    body.innerHTML = `Número Inválido`;
    return;
  }
  for (let i = 1; i <= num; i++) {
     
     body.innerHTML += `<br> Número: ${i}`;
    
  }
}

