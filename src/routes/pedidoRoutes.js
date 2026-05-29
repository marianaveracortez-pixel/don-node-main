const express = require('express');

const router = express.Router();

const pedidoController = require('../controllers/pedidoController');

// Mostrar formulario
router.get('/', (req, res) => {
    res.sendFile('index.html', {
        root: './public'
    });
});

// Procesar pedido
router.post('/pedido', pedidoController.procesarPedido);

// Mostrar pedidos
router.get('/pedidos', (req, res) => {

    const pedidoModel = require('../models/pedidoModel');

    const pedidos = pedidoModel.obtenerPedidos();

    let totalGeneral = 0;

    let filas = pedidos.map(pedido => {

        totalGeneral += pedido.total;

        return `
            <tr>
                <td>${pedido.cliente}</td>
                <td>${pedido.tamano}</td>
                <td>${pedido.ingredientes.join(', ')}</td>
                <td>$${pedido.precioUnitario}</td>
                <td>${pedido.cantidad}</td>
                <td>$${pedido.total}</td>
            </tr>
        `;
    }).join('');

    res.send(`
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Pedidos</title>
<link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.8/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
<div class="container mt-5">
<div class="card shadow p-4">
<h1 class="text-center text-primary mb-4">🍕 Lista de Pedidos</h1>

<div class="table-responsive">
<table class="table table-striped table-bordered table-hover">
<thead class="table-dark">
<tr>
<th>Cliente</th>
<th>Tamaño</th>
<th>Ingredientes</th>
<th>Precio Unitario</th>
<th>Cantidad</th>
<th>Total</th>
</tr>
</thead>
<tbody>
${filas}
</tbody>
</table>
</div>

<div class="alert alert-success fs-5">
<strong>Total acumulado:</strong> $${totalGeneral}
</div>

<div class="text-center">
<a href="/" class="btn btn-primary">Nuevo Pedido</a>
</div>

</div>
</div>
</body>
</html>
    `);
});

module.exports = router;