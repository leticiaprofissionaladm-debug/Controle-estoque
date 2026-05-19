import { useEffect, useState } from "react";
import "./App.css";

function App() {

  // =========================
  // STATES
  // =========================

  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [minQuantity, setMinQuantity] = useState("");
  const [type, setType] = useState("escritorio");

  const [editingId, setEditingId] = useState(null);

  const [filterType, setFilterType] = useState("todos");

  const [search, setSearch] = useState("");

  // =========================
  // BUSCAR PRODUTOS
  // =========================

  const fetchProducts = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/products"
      );

      const data = await response.json();

      setProducts(data);

    } catch (error) {

      console.log("Erro ao buscar:", error);

    }
  };

  // =========================
  // CARREGAR AO ABRIR
  // =========================

  useEffect(() => {

    fetchProducts();

  }, []);

  // =========================
  // ADICIONAR / EDITAR
  // =========================

  const addOrUpdateProduct = async () => {

    try {

      if (!name.trim()) {

        alert("Digite um produto");

        return;
      }

      const productData = {

        name: name.trim(),

        quantity: Number(quantity) || 0,

        minQuantity: Number(minQuantity) || 1,

        type: type || "escritorio",
      };

      // EDITAR
      if (editingId) {

        await fetch(
          `http://localhost:5000/api/products/${editingId}`,
          {
            method: "PUT",

            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify(productData),
          }
        );

      } else {

        // ADICIONAR
        await fetch(
          "http://localhost:5000/api/products",
          {
            method: "POST",

            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify(productData),
          }
        );
      }

      // LIMPAR CAMPOS

      setName("");
      setQuantity("");
      setMinQuantity("");
      setType("escritorio");

      setEditingId(null);

      // RECARREGAR

      fetchProducts();

    } catch (error) {

      console.log("Erro ao salvar:", error);

    }
  };

  // =========================
  // DELETAR
  // =========================

  const deleteProduct = async (id) => {

    try {

      const confirmDelete = window.confirm(
        "Deseja deletar este produto?"
      );

      if (!confirmDelete) return;

      await fetch(
        `http://localhost:5000/api/products/${id}`,
        {
          method: "DELETE",
        }
      );

      fetchProducts();

    } catch (error) {

      console.log("Erro ao deletar:", error);

    }
  };

  // =========================
  // EDITAR
  // =========================

  const editProduct = (product) => {

    setName(product.name || "");

    setQuantity(product.quantity || 0);

    setMinQuantity(product.minQuantity || 1);

    setType(product.type || "escritorio");

    setEditingId(product.id);
  };

  // =========================
  // FILTRAR
  // =========================

  const filteredProducts = products.filter((product) => {

    const productType =
      (product.type || "escritorio")
        .toLowerCase();

    const matchesType =

      filterType === "todos" ||

      productType ===
      filterType.toLowerCase();

    const matchesSearch =

      (product.name || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesType && matchesSearch;
  });

  // =========================
  // CONTADORES
  // =========================

  const lowStockCount = products.filter(

    (p) =>
      p.quantity > 0 &&
      p.quantity <= p.minQuantity

  ).length;

  const endedCount = products.filter(

    (p) => p.quantity === 0

  ).length;

  // =========================
  // RENDER
  // =========================

  return (

    <div className="container">

      <h1>📦 Controle de Estoque</h1>

      {/* ALERTA */}

      {lowStockCount > 0 && (

        <div className="alert">
          ⚠️ Existem produtos com estoque baixo!
        </div>

      )}

      {/* DASHBOARD */}

      <div className="dashboard">

        <div className="card">
          <h3>Total</h3>
          <p>{products.length}</p>
        </div>

        <div className="card">
          <h3>Baixo</h3>
          <p>{lowStockCount}</p>
        </div>

        <div className="card">
          <h3>Acabou</h3>
          <p>{endedCount}</p>
        </div>

      </div>

      {/* PESQUISA */}

      <div className="search-box">

        <input
          type="text"
          placeholder="Pesquisar produto 🔍"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="search-input"
        />

      </div>

      {/* FILTROS */}

      <div className="filters">

        <button
          onClick={() => setFilterType("todos")}
        >
          Todos
        </button>

        <button
          onClick={() =>
            setFilterType("escritorio")
          }
        >
          Escritório
        </button>

        <button
          onClick={() =>
            setFilterType("mercado")
          }
        >
          Mercado
        </button>

      </div>

      {/* FORM */}

      <div className="form">

        <input
          type="text"
          placeholder="Produto"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Quantidade"
          value={quantity}
          onChange={(e) =>
            setQuantity(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Mínimo"
          value={minQuantity}
          onChange={(e) =>
            setMinQuantity(e.target.value)
          }
        />

        <select
          value={type}
          onChange={(e) =>
            setType(e.target.value)
          }
        >

          <option value="escritorio">
            Escritório
          </option>

          <option value="mercado">
            Mercado
          </option>

        </select>

        <button onClick={addOrUpdateProduct}>

          {editingId
            ? "Salvar"
            : "Adicionar"}

        </button>

      </div>

      {/* TABELA */}

      <table>

        <thead>

          <tr>

            <th>ID</th>
            <th>Produto</th>
            <th>Tipo</th>
            <th>Quantidade</th>
            <th>Mínimo</th>
            <th>Status</th>
            <th>Ações</th>

          </tr>

        </thead>

        <tbody>

          {filteredProducts
            .sort((a, b) =>
              a.name.localeCompare(b.name)
            )
            .map((product) => {
              const isLowStock =

                product.quantity > 0 &&

                product.quantity <=
                product.minQuantity;

              return (

                <tr
                  key={product.id}
                  className={
                    isLowStock
                      ? "low-row"
                      : ""
                  }
                >

                  <td>{product.id}</td>

                  <td>{product.name}</td>

                  <td>

                    {product.type === "mercado"
                      ? "🛒 Mercado"
                      : "📁 Escritório"}

                  </td>

                  <td>{product.quantity}</td>

                  <td>{product.minQuantity}</td>

                  <td>

                    {product.quantity === 0 ? (

                      <span className="ended">
                        Acabou
                      </span>

                    ) : isLowStock ? (

                      <span className="low">
                        Baixo
                      </span>

                    ) : (

                      <span className="ok">
                        OK
                      </span>

                    )}

                  </td>

                  <td>

                    <button
                      className="edit-btn"
                      onClick={() =>
                        editProduct(product)
                      }
                    >
                      Editar
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteProduct(product.id)
                      }
                    >
                      Deletar
                    </button>

                  </td>

                </tr>
              );
            })}

        </tbody>

      </table>

    </div>
  );
}

export default App;