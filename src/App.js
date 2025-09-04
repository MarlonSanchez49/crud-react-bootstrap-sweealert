import "./App.css";
import { useState, useEffect } from "react";
import Axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Swal from "sweetalert2";

function App() {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState();
  const [pais, setPais] = useState("");
  const [cargo, setCargo] = useState("");
  const [anios, setAnios] = useState();
  const [id, setId] = useState();
  const [editar, setEditar] = useState(false);
  const [empleadosList, setEmpleados] = useState([]);

  const add = () => {
    Axios.post("http://localhost:3001/create", {
      nombre,
      edad,
      pais,
      cargo,
      anios,
    })
      .then(() => {
        getEmpleados();
        limpiarCampos();
        Swal.fire({
          title: "Registro exitoso",
          html: `<i>El empleado ${nombre} fue registrado con éxito</i>`,
          icon: "success",
          timer: 3000,
        });
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text:
            JSON.parse(JSON.stringify(error)).message === "Network Error"
              ? "Intente más tarde"
              : JSON.parse(JSON.stringify(error)).message,
        });
      });
  };

  const update = () => {
    Axios.put("http://localhost:3001/update", {
      id,
      nombre,
      edad,
      pais,
      cargo,
      anios,
    })
      .then(() => {
        getEmpleados();
        limpiarCampos();
        Swal.fire({
          title: "Actualización exitosa",
          html: `<i>El empleado ${nombre} fue actualizado con éxito</i>`,
          icon: "success",
          timer: 3000,
        });
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text:
            JSON.parse(JSON.stringify(error)).message === "Network Error"
              ? "Intente más tarde"
              : JSON.parse(JSON.stringify(error)).message,
        });
      });
  }; // ✅ Aquí cierra bien update

  const deleteEmple = (val) => {
    Swal.fire({
      title: "¿Confirmar eliminado?",
      html: `<i>Realmente desea eliminar a ${val.nombre}</i>`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, eliminarlo",
    }).then((result) => {
      if (result.isConfirmed) {
        Axios.delete(`http://localhost:3001/delete/${val.id}`)
          .then(() => {
            getEmpleados();
            limpiarCampos();
            Swal.fire({
              title: "¡Eliminado!",
              text: `${val.nombre} fue eliminado`,
              icon: "success",
              timer: 2000,
            });
          })
          .catch((error) => {
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text:
                JSON.parse(JSON.stringify(error)).message === "Network Error"
                  ? "Intente más tarde"
                  : JSON.parse(JSON.stringify(error)).message,
            });
          });
      }
    });
  };

  const limpiarCampos = () => {
    setAnios("");
    setNombre("");
    setCargo("");
    setEdad("");
    setPais("");
    setId("");
    setEditar(false);
  };

  const editarEmpleado = (val) => {
    setEditar(true);
    setNombre(val.nombre);
    setEdad(val.edad);
    setCargo(val.cargo);
    setPais(val.pais);
    setAnios(val.anios);
    setId(val.id);
  };

  const getEmpleados = () => {
    Axios.get("http://localhost:3001/empleados").then((response) => {
      setEmpleados(response.data);
    });
  };

  useEffect(() => {
    getEmpleados();
  }, []);

  return (
    <div className="container">
      <div className="card text-center">
        <div className="card-header">GESTIÓN DE EMPLEADOS</div>
        <div className="card-body">
          {/* Nombre */}
          <div className="input-group mb-3">
            <span className="input-group-text">Nombre:</span>
            <input
              type="text"
              onChange={(e) => setNombre(e.target.value)}
              className="form-control"
              value={nombre}
              placeholder="Ingrese un nombre"
            />
          </div>

          {/* Edad */}
          <div className="input-group mb-3">
            <span className="input-group-text">Edad:</span>
            <input
              type="number"
              onChange={(e) => setEdad(e.target.value)}
              className="form-control"
              value={edad}
              placeholder="Ingrese una edad"
            />
          </div>

          {/* País */}
          <div className="input-group mb-3">
            <span className="input-group-text">País:</span>
            <input
              type="text"
              onChange={(e) => setPais(e.target.value)}
              className="form-control"
              value={pais}
              placeholder="Ingrese un país"
            />
          </div>

          {/* Cargo */}
          <div className="input-group mb-3">
            <span className="input-group-text">Cargo:</span>
            <input
              type="text"
              onChange={(e) => setCargo(e.target.value)}
              className="form-control"
              value={cargo}
              placeholder="Ingrese un cargo"
            />
          </div>

          {/* Años de experiencia */}
          <div className="input-group mb-3">
            <span className="input-group-text">Años de experiencia:</span>
            <input
              type="number"
              onChange={(e) => setAnios(e.target.value)}
              className="form-control"
              value={anios}
              placeholder="Ingrese los años"
            />
          </div>
        </div>
        <div className="card-footer text-muted">
          {editar ? (
            <div>
              <button className="btn btn-warning m-2" onClick={update}>
                Actualizar
              </button>
              <button className="btn btn-info m-2" onClick={limpiarCampos}>
                Cancelar
              </button>
            </div>
          ) : (
            <button className="btn btn-success" onClick={add}>
              Registrar
            </button>
          )}
        </div>
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>Edad</th>
            <th>País</th>
            <th>Cargo</th>
            <th>Experiencia</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {empleadosList.map((val) => (
            <tr key={val.id}>
              <th>{val.id}</th>
              <td>{val.nombre}</td>
              <td>{val.edad}</td>
              <td>{val.pais}</td>
              <td>{val.cargo}</td>
              <td>{val.anios}</td>
              <td>
                <div className="btn-group">
                  <button
                    className="btn btn-info"
                    onClick={() => editarEmpleado(val)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => deleteEmple(val)}
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;

