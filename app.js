// Ejercicio Práctico 1 - Área de un círculo

// 1. Pedimos al usuario el diámetro
var diametro = prompt("Ingrese un diámetro de la circunferencia");

// 2. Calculamos el radio
var radio = diametro / 2;

// 3. Calculamos el área usando Math.PI y Math.pow()
var area = Math.PI * Math.pow(radio, 2);

// 4. Mensaje por consola
console.log(area);

// 5. Mensaje por ventana de alerta
window.alert("El valor del área para la circunferencia de diámetro " + diametro + " es igual a " + area);

// 6. Muestra el resultado en la página
var resultado = document.getElementById("resultado");
resultado.innerHTML = "El valor del área para la circunferencia de diámetro " + diametro + " es igual a " + area;