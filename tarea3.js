//1 Función basica — Calculo de impuestos

function calcularTotalCompra(precios) {

    // obtener el subtotal (sin iva)
    const subtotal = precios.reduce((acum, precio) => acum + precio, 0);

    // El IVA se obtiene multiplicando el subtotal por 0.12.
    const IVA = subtotal * 0.12;

    // El total es la suma del subtotal más el IVA.
    const total = subtotal + IVA;

    // Retorno un objeto con los tres valores para tener todo organizado.
    return {
        subtotal,
        IVA,
        total
    };
}

console.log(calcularTotalCompra([100, 202, 303])); //pongo 3 productos inge los suma y saca el iva.

//2. de metros a kilometros:

const convertirDistancias = function(distancias) {
    // Divido cada distancia entre 1000 para pasarla a km.
    return distancias.map(metros => metros / 1000);
};

// Ejemplo para probar con 3 distancias me regresa en kilometros cada uno:
console.log(convertirDistancias([100, 500, 1500]));


// 3. Funcion flecha — Calculo de descuentos

// Analisis del descuento
const precioFinal = (precio, descuento = 0.15) => {

    // analisis donde el precio es mayor a 1000 entonces le damos 20%
    if (precio > 1000) {
        descuento = 0.20;
    }

    // resultado final
    const final = precio - (precio * descuento);

    // Mensaje final muesta original y final
    console.log(`Precio original: Q${precio}. Precio final: Q${final}.`);
};


// Ejemplos para probar:
precioFinal(500);    // aplica 15%
precioFinal(1800);   // aplica 20%

// 4. Parametros predeterminados — Generacion de mensajes

function enviarCorreo(destinatario = "soporte@empresa.com", mensaje = "Consulta general") {
    console.log(destinatario);
    console.log(mensaje);
}

// Ejemplo:
enviarCorreo();

// 5. Parametros Rest — Procesamiento de valores variables
function calcularPromedio(...valores) {
 // Todos tienen que ser numeros
    const soloNumeros = valores.every(v => typeof v === "number");

    if (!soloNumeros) {
        return "Error: todos tienen que ser numeros";
    }
    // Suma
    const suma = valores.reduce((acum, val) => acum + val, 0);

    // promedio
    const promedio = suma / valores.length;

    // agregamos 2 decimales al promedio
    return promedio.toFixed(2);
}

console.log(calcularPromedio(50,100,300));

// 6. Callbacks — Ejecución condicional de funciones

// Callback  transferencia (5%)
function comisionTransferencia(monto) {
    return monto * 0.05;
}

// Callback servicio (2%)
function comisionPagoServicio(monto) {
    return monto * 0.02;
}

// logica de los 2 
function ejecutarTransaccion(monto, callback) {
    // El callback calculando la comision
    const comision = callback(monto);

    // Monto final 
    const total = monto - comision;

    // Mostramos los datos requeridos
    console.log(`Comision aplicada: Q${comision}`);
    console.log(`Monto final: Q${total}`);
}

ejecutarTransaccion(302, comisionTransferencia); //aqui lo hacemos con transferencia que es del 5%
ejecutarTransaccion(450, comisionPagoServicio);//aqui lo hacemos con pago servicio que es del 2%


// 7) Funcion recursiva — Busqueda jerarquica   
//primero los folders con sus archivos (ejemplo json que nos da el inge)
const sistemaArchivos = {
  Documentacion: {
    Politicas: {
      archivos: [
        "seguridad_datos.pdf",
        "confidencialidad.docx",
        "uso_recursos_informaticos.txt",
      ],
    },
    Manuales: {
      Usuarios: {
        archivos: [
          "Guia_instalacion.pdf",
          "manual_funcional.docx",
          "preguntas_frecuentes.txt",
        ],
      },
      tecnico: {
        archivos: [
          "arquitectura_sistema.drawio",
          "configuracion_servidor.md",
          "mantenimiento_periodico.xlsx",
        ],
      },
    },
  },
};

// carpeta es donde estan las subcarpetas, nombreArchivo busca los archivos de arriba, y la ruta es que va a tomar para encontrarlo

function buscarArchivo(carpeta, nombreArchivo, ruta = "") {
  if (Array.isArray(carpeta.archivos)) {
    if (carpeta.archivos.includes(nombreArchivo)) {
      const rutaCompleta = ruta ? `${ruta}/${nombreArchivo}` : nombreArchivo;//ternario
      console.log(rutaCompleta); 
      return true;
    }
  }

  // 2) recorrido de subcarpeta
  for (const [nombreSubcarpeta, contenido] of Object.entries(carpeta)) {
    if (nombreSubcarpeta === "archivos") continue; // ya lo revisamos
    if (contenido && typeof contenido === "object" && !Array.isArray(contenido)) {
      const nuevaRuta = ruta ? `${ruta}/${nombreSubcarpeta}` : nombreSubcarpeta; //ternario tambien mas limpio else if me ampliaba mucho
      const encontrado = buscarArchivo(contenido, nombreArchivo, nuevaRuta);
      if (encontrado) return true; // pararla aqui 
    }
  }
  return false;
}

console.log (buscarArchivo(sistemaArchivos, "prueba.txt"));
console.log (buscarArchivo(sistemaArchivos, "mantenimiento_periodico.xlsx")); //inge aqui la funcion buscarArchivo busca la carpeta en sistemaArchivos
//luego buscar el nombre del archivo, si es incorrecto tira false y si no true + la ruta


// 8. Closures — Encapsulacion de contexto

function crearSesion(usuario) {
    let acciones = 0; // clave del closure aunque crearSesion termina la variable no va a desaparecer la funcion lo recuerda

    // Función interna que recuerda el valor de 'acciones'
    return function() {
        acciones += 1;
        console.log(`Usuario ${usuario} ha realizado ${acciones} acción(es).`);
    };
}

const sesionDiego = crearSesion("Diego");//aqui la funcion que registra las acciones realizas que vienen de la funcion de arriba como lo pide el inciso el inge

sesionDiego();//imprimir la accion
sesionDiego();//aqui pruebo y si me marca 2 acciones



// 9. Metodo dentro de objeto — Representacion de entidades

const usuario = {
    nombre: "Diego",
    edad: 35, //objeto con mi nombre y edad

    // Metodos que pide
    presentarse() {
        console.log(`Nombre: ${this.nombre}, Edad: ${this.edad}`);
    },
    cumplirAños() {
        this.edad += 1; //agregamos 1 a;o
    }
};
//probamos metodos
usuario.presentarse();   // aqui me presento con la edad inciial
usuario.cumplirAños();    // este le sube 1 a;o
usuario.presentarse();   // nueva impresion muestra en a;o extra


// 10. Funcion constructora — Modelado de entidades


function Producto(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;

    // Metodo para aplicar descuento
    this.aplicarDescuento = function(porcentaje) {
        const rebaja = this.precio * porcentaje;
        this.precio = this.precio - rebaja;
    };
}

const prod1 = new Producto("Vaso", 25);
const prod2 = new Producto("Plato", 30);
const prod3 = new Producto("tenedor", 10);

//espero este bien pero asi lo pide el ejercicio, aqui va el producto sin descuento
console.log("Precio regular");
console.log(prod1.nombre, "Q", prod1.precio);
console.log(prod2.nombre, "Q", prod2.precio);
console.log(prod3.nombre, "Q", prod3.precio);

//aplico el descuento
prod1.aplicarDescuento(0.05); // 5%
prod2.aplicarDescuento(0.02); // 2%
prod3.aplicarDescuento(0.03); // 3%

//resultado con descuento
console.log("Total con descuento");
console.log(prod1.nombre, "Q", prod1.precio);
console.log(prod2.nombre, "Q", prod2.precio);
console.log(prod3.nombre, "Q", prod3.precio);

// 11. Funcion generadora — Secuencias controladas

function* generadorTickets() {
    let numero = 1; // ticket inicial

    while (true) {
        console.log(`Ticket asignado: ${numero}`);
        yield numero;//segun entiendo esta es la clave, aqui esta pausa en donde entregamos el numero, luego sigue con el siguiente numero+++
        numero++; // siguiente ticket
    }
}

//ejemplo, 3 personas piden 3 tickets

const tickets = generadorTickets();

tickets.next(); 
tickets.next(); 
tickets.next(); 

// 12. Funcion asincrona — Manipulación de promesas

async function obtenerUsuarios() {
    try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");

        // Convertimos la respuesta a JSON
        const usuarios = await respuesta.json();

        // Recorremos e imprimimos nombre y correo
        usuarios.forEach(u => {
            console.log(`Nombre: ${u.name}, Correo: ${u.email}`);
        });

    } catch (error) {
        console.log("Error al obtener usuarios:", error.message);//por si llegaramos a tener algun problema al obtener los datos
    }
}

obtenerUsuarios();


//13 la creacion main mandando a llamar / ejecturar algunas de las funciones que ya tengo aqui:

async function main() {

    console.log("1) Calcular total de compra");
    const compra = calcularTotalCompra([300, 400, 500]); //esta es la de la # 1
    console.log(compra);

    console.log("\n2) Registrar acciones de sesión");
    const sesion = crearSesion("Diego");//esta es la del 8
    sesion();
    sesion();

    console.log("\n3) Generar tres tickets");
    const tickets = generadorTickets(); //esta es la del 11
    console.log(tickets.next().value);
    console.log(tickets.next().value);
    console.log(tickets.next().value);

    console.log("\n4) Obtener datos externos");
    await obtenerUsuarios();  //esta es la funcion del 12

}

main();

