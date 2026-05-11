function subtotal(precio, cantidad) {
    return precio * cantidad;
}

function descuento(monto) {
    return monto >=100? monto * 0.10 : 0;
}

function totalPagar(precio, cantidad) {
    const sub = subtotal(precio, cantidad);
    const desc = descuento(sub);
    return sub - desc;
}