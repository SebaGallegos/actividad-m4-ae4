# Tarea m4-ae4

## Contexto 

Imagina que están desarrollando el sistema de pedidos de una cafetería virtual. Cada bebida y alimento se prepara en un tiempo distinto y algunos ingredientes pueden no estar disponibles, lo cual puede provocar un fallo. El equipo debe coordinar los pasos del pedido usando promesas para simular la preparación de cada ítem.

## Ejecución

Para ejecutar el proyecto, abre el archivo `index.html` con la extensión Live Server y ejecuta en la consola del navegador (F12) los siguientes comandos:

- Para ejecutar el pedido de forma síncrona: `realizarPedido()`
- Para ejecutar el pedido de forma asíncrona: `realizarPedidoAsync()`

## ¿Como se manejaron los errores?

Los errores se manejaron usando `.catch()` en la versión con promesas y bloques `try...catch` en la versión asíncrona, permitiendo capturar y mostrar los fallos de cada paso sin detener el resto del proceso, de modo que el pedido continúa y se informa claramente qué elementos se prepararon y cuáles no.

## Estructura de archivos

```
index.html
README.md
📁 assets
│   ├── 📁 js
│   │   ├── main.js
```
