/**
 * Función que simula la preparación de una taza de café
 * en 1 a 3 segundos y que puede fallar con un 20%
 * de probabilidad.
 * 
 * @returns {Promise<void>} Éxito o fracaso al preparar el café
 */
const prepararCafe = () => {
  return new Promise((resolve, reject) => {
    const tiempo = Math.floor(Math.random() * 3000) + 1000;

    if (Math.random() < 0.2) {
      return reject(new Error("Falta café."));
    }

    setTimeout(() => {
      console.log(`Café preparado en ${(tiempo / 1000).toFixed(1)} segundos`);
      resolve();
    }, tiempo);
  });
}

/**
 * Función que simula el tostado de pan en 2 a 4 segundos
 * y que puede fallar con un 20% de probabilidad.
 * 
 * @returns {Promise<void>} Éxito o fracaso al tostar pan
 */
const tostarPan = () => {
  return new Promise((resolve, reject) => {
    // esto tarda de 2 a 4 segundos
    const tiempo = Math.floor(Math.random() * 4000) + 2000;

    // tiene una probabilidad del 20% de fallar
    if (Math.random() < 0.2) {
      return reject(new Error("No hay pan."));
    }

    setTimeout(() => {
      console.log(`Pan tostado en ${(tiempo / 1000).toFixed(1)} segundos`);
      resolve();
    }, tiempo);
  });
}

/**
 * Función que simula la preparación de jugo de frutas
 * en 1 a 2 segundos y que puede fallar con un 20%
 * de probabilidad.
 * 
 * @returns {Promise<void>} Éxito o fracaso al preparar el jugo
 */
const exprimirJugo = () => {
  return new Promise((resolve, reject) => {
    // esto tarda de 1 a 2 segundos
    const tiempo = Math.floor(Math.random() * 2000) + 1000;

    // tiene una probabilidad del 20% de fallar
    if (Math.random() < 0.2) {
      return reject(new Error("No hay frutas para el jugo."));
    }

    setTimeout(() => {
      console.log(`Jugo exprimido en ${(tiempo / 1000).toFixed(1)} segundos`);
      resolve();
    }, tiempo);
  });
}

const resumenPedido = (estado) => {
  console.log(`Pedido:`);
  console.log(` - Café: ${estado.cafe ? "Preparado" : "No disponible"}`);
  console.log(` - Pan tostado: ${estado.pan ? "Preparado" : "No disponible"}`);
  console.log(` - Jugo: ${estado.jugo ? "Preparado" : "No disponible"}`);
}

const realizarPedido = () => {
  console.log("Comenzando a preparar pedido, espere por favor...");
  const estado = { cafe: false, pan: false, jugo: false };

  prepararCafe()
    .then(() => { estado.cafe = true; })
    .catch((error) => {
      console.error(`Error al preparar el café: ${error.message}`);
    })
    .then(() => tostarPan())
    .then(() => { estado.pan = true; })
    .catch((error) => {
      console.error(`Error al tostar el pan: ${error.message}`);
    })
    .then(() => exprimirJugo())
    .then(() => { estado.jugo = true; })
    .catch((error) => {
      console.error(`Error al exprimir el jugo: ${error.message}`);
    })
    .then(() => {
      console.log("¡Desayuno listo!");
      resumenPedido(estado);
    });
}

const realizarPedidoAsync = async () => {
  console.log("Comenzando a preparar pedido, espere por favor...");
  const estado = { cafe: false, pan: false, jugo: false };

  try { 
    await prepararCafe();
    estado.cafe = true; 
  } catch (error) { 
    console.error(`Error al preparar el café: ${error.message}`); 
  }

  try { 
    await tostarPan();
    estado.pan = true;
  } catch (error) { 
    console.error(`Error al tostar el pan: ${error.message}`); 
  }

  try { 
    await exprimirJugo();
    estado.jugo = true; 
  } catch (error) { 
    console.error(`Error al exprimir el jugo: ${error.message}`);
  }

  resumenPedido(estado);
  console.log("¡Desayuno listo!");
}