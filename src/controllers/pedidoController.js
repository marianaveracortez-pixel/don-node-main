const pedidoModel = require('../models/pedidoModel');

const precios = {
    Chica: { base: 3990, extra: 500 },
    Mediana: { base: 5990, extra: 800 },
    Grande: { base: 8490, extra: 1200 }
};

function procesarPedido(req, res) {
    const { cliente, tamano, ingredientes, cantidad } = req.body;

    let ingredientesSeleccionados = ingredientes || [];

    if (!Array.isArray(ingredientesSeleccionados)) {
        ingredientesSeleccionados = [ingredientesSeleccionados];
    }

    const cantidadIngredientes = ingredientesSeleccionados.length;
    const extras = Math.max(cantidadIngredientes - 3, 0);

    const precioUnitario =
        precios[tamano].base +
        (extras * precios[tamano].extra);

    const total = precioUnitario * parseInt(cantidad);

    const pedido = {
        cliente,
        tamano,
        ingredientes: ingredientesSeleccionados,
        precioUnitario,
        cantidad,
        total
    };

    pedidoModel.guardarPedido(pedido);

    res.redirect('/pedidos');
}

module.exports = {
    procesarPedido
};
