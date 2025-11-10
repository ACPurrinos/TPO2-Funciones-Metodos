 /********************************************************************
TPO2 - Funciones y Métodos de Arrays
Alumno: PURRIÑOS ANDREA
Materia: DESARROLLO DE SISTEMAS WEB FRONT END
********************************************************************/
/***********************************************************
 1. Calcular área rectángulo 
 *************************************************************/

const base = 5;
const altura = 3;

const calcularAreaRectangulo = (base, altura) => {
  return base * altura;
};

console.log(`El área de un rectángulo de ${base} x ${altura} es: ${calcularAreaRectangulo(base, altura)}`);
console.log("--------------------------------------------------");

/***********************************************************
2. Contar palabras en una cadena
*************************************************************/

const contarPalabras = (cadena) => {
  const texto = cadena.trim();
  if (texto === "") return 0;

  const palabras = texto.split(/\s+/);
  return palabras.length;
};

const cadena2 = "Humahuaca es un lugar copado";
console.log(`La frase: "${cadena2}" tiene ${contarPalabras(cadena2)} palabras.`);
console.log("--------------------------------------------------");

/***********************************************************
3. Contar vocales en una cadena
*************************************************************/

const contarVocales = (cadena) => {
  const texto = cadena.toUpperCase();
  const coincidencias = texto.match(/[AEIOUÁÉÍÓÚ]/g);
  return coincidencias ? coincidencias.length : 0;
};

const cadenaVocales = "Javascript";
console.log(`La palabra "${cadenaVocales}" tiene ${contarVocales(cadenaVocales)} vocales.`);
console.log("--------------------------------------------------");

/***********************************************************
4. Encontrar el palíndromo
*************************************************************/

const esPalindromo = (cadenaPalindromo) => {
  const palabra = cadenaPalindromo.toLowerCase();
  const invertida = palabra.split('').reverse().join('');
  return palabra === invertida;
};

const cadenaPalindromo = "neuquen";
console.log(`La palabra "${cadenaPalindromo}" ${esPalindromo(cadenaPalindromo) ? "es palíndromo" : "no es palíndromo"}.`);
console.log("--------------------------------------------------");

/***********************************************************
5. Edad canina (flexible: consola o navegador)
*************************************************************/

const edadCanina = (edadPerro) => {
  let edadNum;

  if (typeof edadPerro === "number") {
    // Modo consola
    edadNum = edadPerro;
  } else {
    // Modo navegador
    while (true) {
      edadPerro = prompt("¿Cuántos años tiene tu perro?");
      if (edadPerro === null) {
        console.log("Operación cancelada 🐾");
        return;
      }

      edadPerro = edadPerro.trim();
      edadNum = Number(edadPerro);

      if (edadPerro === "" || isNaN(edadNum) || edadNum <= 0) {
        alert("⚠️ Por favor, ingresá un número válido mayor que 0.");
      } else {
        break;
      }
    }
  }

  const edadHumana = edadNum * 7;
  const mensaje = `🐶 Tu perro tiene ${edadHumana} años humanos.`;

  console.log(mensaje);
  if (typeof window !== "undefined" && edadPerro === undefined) {
    alert(mensaje);
  }

  return edadHumana;
};

// Modo consola
edadCanina(7);

// Modo navegador
// edadCanina();
console.log("--------------------------------------------------");

/***********************************************************
6. Convertir la primera letra de cada palabra en mayúscula
*************************************************************/

const capitalizarPalabras = (cadena) => {
  return cadena
    .split(" ")
    .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase())
    .join(" ");
};

const cadenaMayusculas = "hola mundo desde javascript";
console.log(`Capitalizar palabras: "${cadenaMayusculas}" es: "${capitalizarPalabras(cadenaMayusculas)}"`);
console.log("--------------------------------------------------");

/***********************************************************
7. Generar los primeros N números de Fibonacci
*************************************************************/

const fibonacci = (n) => {
  if (typeof n !== "number" || n <= 0 || isNaN(n)) return [];
  if (n === 1) return [0];

  const serie = [0, 1];
  for (let i = 2; i < n; i++) {
    serie.push(serie[i - 1] + serie[i - 2]);
  }
  return serie;
};

const numero = 5;
console.log(`Los primeros ${numero} números de la sucesión de Fibonacci son: ${fibonacci(numero)}`);
console.log("--------------------------------------------------");

/***********************************************************
8. Lista de Productos
*************************************************************/

const productos = [
  { id: 1, nombre: 'Laptop', precio: 1200, stock: 15, categoria: 'electrónica' },
  { id: 2, nombre: 'Mouse', precio: 25, stock: 50, categoria: 'electrónica' },
  { id: 3, nombre: 'Teclado', precio: 45, stock: 30, categoria: 'electrónica' },
  { id: 4, nombre: 'Monitor', precio: 300, stock: 20, categoria: 'electrónica' },
  { id: 5, nombre: 'Libro', precio: 15, stock: 100, categoria: 'libros' }
];

console.log("Mostrar productos (forEach):");
productos.forEach(p => console.log(`Artículo ${p.id} ${p.nombre}: $${p.precio}`));
console.log("");

console.log("Array solo nombres (map):");
const soloNombres = productos.map(p => p.nombre);
console.log(soloNombres);
console.log("");

console.log("Productos electrónicos con stock > 20 (filter):");
const arrayFiltrado = productos.filter(p => p.categoria === "electrónica" && p.stock > 20);
console.log(arrayFiltrado);
console.log("");

console.log("Producto con id 3 (find):");
const productoEncontrado = productos.find(p => p.id === 3);
console.log(productoEncontrado);
console.log("");

console.log("Valor total inventario (reduce):");
const valorTotal = productos.reduce((acum, p) => acum + p.precio * p.stock, 0);
console.log(`$${valorTotal}`);
console.log("--------------------------------------------------");

/***********************************************************
9. Estudiantes y Calificaciones
*************************************************************/

const estudiantes = [
  { id: 1, nombre: 'Ana', edad: 20, calificaciones: [8, 9, 7, 8] },
  { id: 2, nombre: 'Carlos', edad: 22, calificaciones: [6, 7, 8, 7] },
  { id: 3, nombre: 'María', edad: 21, calificaciones: [9, 9, 8, 10] },
  { id: 4, nombre: 'Juan', edad: 19, calificaciones: [7, 6, 5, 8] }
];

console.log("Estudiantes y calificaciones (forEach):");
estudiantes.forEach(e => console.log(`Estudiante: ${e.nombre}. Edad: ${e.edad}`));
console.log("");

console.log("Promedio de calificaciones (map):");
const promedio = estudiantes.map(e => {
  const suma = e.calificaciones.reduce((acc, nota) => acc + nota, 0);
  return { nombre: e.nombre, promedio: suma / e.calificaciones.length };
});
console.log(promedio);
console.log("");

console.log("Estudiantes con promedio > 7.5 (filter):");
const estudiantesFiltrados = promedio.filter(e => e.promedio > 7.5);
console.log(estudiantesFiltrados);
console.log("");

console.log("Encontrar estudiante 'María' (find):");
const encontrarNombre = estudiantes.find(e => e.nombre === "María");
console.log(encontrarNombre);
console.log("");

console.log("Edad promedio de los estudiantes (reduce):");
const totalEdades = estudiantes.reduce((acc, e) => acc + e.edad, 0);
console.log((totalEdades / estudiantes.length).toFixed(2));
console.log("--------------------------------------------------");

/***********************************************************
10. Películas
*************************************************************/

const peliculas = [
  { id: 1, titulo: 'El Padrino', año: 1972, duracion: 175, genero: 'drama', rating: 9.2 },
  { id: 2, titulo: 'Pulp Fiction', año: 1994, duracion: 154, genero: 'crimen', rating: 8.9 },
  { id: 3, titulo: 'El Señor de los Anillos', año: 2001, duracion: 178, genero: 'fantasía', rating: 8.8 },
  { id: 4, titulo: 'Interestelar', año: 2014, duracion: 169, genero: 'ciencia ficción', rating: 8.6 },
  { id: 5, titulo: 'Parásitos', año: 2019, duracion: 132, genero: 'drama', rating: 8.6 }
];

console.log("Título y año de cada película (forEach):");
peliculas.forEach(p => console.log(`${p.titulo} - ${p.año}`));
console.log("");

console.log("Array títulos en mayúsculas (map):");
const titulosMayusculas = peliculas.map(p => p.titulo.toUpperCase());
console.log(titulosMayusculas);
console.log("");

console.log("Películas de drama con rating > 8.5 (filter):");
const dramasAltaPuntuacion = peliculas.filter(p => p.genero === "drama" && p.rating > 8.5);
console.log(dramasAltaPuntuacion);
console.log("");

console.log("Película estrenada en 2014 (find):");
const pelicula2014 = peliculas.find(p => p.año === 2014);
console.log(pelicula2014);
console.log("");

console.log("Duración total de todas las películas (reduce):");
const duracionTotal = peliculas.reduce((acc, p) => acc + p.duracion, 0);
console.log(`${duracionTotal} minutos`);
console.log("--------------------------------------------------");


