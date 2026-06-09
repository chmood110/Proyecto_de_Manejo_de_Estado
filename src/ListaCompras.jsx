import { useState } from "react";

function ListaCompras() {
  const [productos, setProductos] = useState([]);
  const [nuevoProducto, setNuevoProducto] = useState("");

  const agregarProducto = () => {
    const productoLimpio = nuevoProducto.trim();

    if (productoLimpio === "") return;

    setProductos([...productos, productoLimpio]);
    setNuevoProducto("");
  };

  const eliminarProducto = (indexEliminar) => {
    const nuevaLista = productos.filter((_, index) => index !== indexEliminar);
    setProductos(nuevaLista);
  };

  const manejarEnter = (e) => {
    if (e.key === "Enter") {
      agregarProducto();
    }
  };

  return (
    <section className="shopping">
      <div className="shopping-content">
        <p className="shopping-label">useState practice</p>

        <h1>Lista de compras</h1>

        <p className="shopping-description">
          Agrega productos a tu lista y elimínalos cuando ya no los necesites.
        </p>

        <div className="shopping-form">
          <input
            type="text"
            value={nuevoProducto}
            onChange={(e) => setNuevoProducto(e.target.value)}
            onKeyDown={manejarEnter}
            placeholder="Ejemplo: leche, pan, frutas..."
          />

          <button type="button" onClick={agregarProducto}>
            Agregar
          </button>
        </div>

        {productos.length === 0 ? (
          <p className="empty-message">
            Tu lista está vacía. Agrega tu primer producto.
          </p>
        ) : (
          <ul className="shopping-list">
            {productos.map((producto, index) => (
              <li key={`${producto}-${index}`}>
                <span>{producto}</span>

                <button type="button" onClick={() => eliminarProducto(index)}>
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        )}

        <p className="counter">
          Productos en la lista: <strong>{productos.length}</strong>
        </p>
      </div>
    </section>
  );
}

export default ListaCompras;
