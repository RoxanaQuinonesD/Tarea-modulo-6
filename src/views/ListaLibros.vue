<template>
  <div class="layout">
    <div class="catalogo">

      <div class="barra-superior">
        <button type="button" @click="abrirFormularioNuevo">Agregar libro nuevo</button>
        <input v-model="busqueda" placeholder="Buscar libro..." />

        <select v-model="categoriaSeleccionada">
          <option value="">Todas las categorías</option>
          <option>Autobiográfico</option>
          <option>Ciencia Ficción</option>
          <option>Educativo</option>
          <option>Historia</option>
          <option>Novela</option>
        </select>
      </div>

      <p v-if="librosFiltrados.length === 0">No hay libros disponibles</p>
      <p v-show="librosFiltrados.length > 0">Lista de libros</p>

      <div class="contenedor-libros">
        <Libro
          v-for="libro in librosFiltrados"
          :key="libro.id"
          :libro="libro"
          @agregar="agregarAlCarrito"
          @eliminar="eliminarLibro"
          @editar="editarLibro"
          @detalle="irADetalle"
        />
      </div>
    </div>

    <div v-if="carrito.length > 0" class="carrito">
      <h2>Carrito ({{ totalCantidad }})</h2>

      <button type="button" @click.once="vaciarCarrito">Vaciar carrito</button>

      <div v-for="(item, index) in carritoAgrupado" :key="index" class="item-carrito">
        <div class="item-info">
          <span class="nombre">{{ item.nombre }}</span>
          <span class="cantidad">x{{ item.cantidad }}</span>
        </div>

        <div class="item-precio">
          ${{ item.precio * item.cantidad }}
        </div>

        <button type="button" @click="eliminarDelCarrito(item)">❌</button>
      </div>

      <div class="total">
        Total: ${{ total }}
      </div>
    </div>

    <div v-if="mostrarFormulario" class="modal-overlay" @click="mostrarFormulario = false">
      <div class="modal-content" @click.stop>

  <form @submit.prevent="agregarLibro">

    <button class="btn-cerrar" type="button" @click="mostrarFormulario = false">✖</button>

    <h3>{{ nuevoLibro.id ? 'Editar libro' : 'Nuevo libro' }}</h3>

    <p v-if="errorFormulario" style="color: red">{{ errorFormulario }}</p>

    <input v-model="nuevoLibro.nombre" placeholder="Nombre" />
    <input v-model="nuevoLibro.autor" placeholder="Autor" />
    <input v-model.number="nuevoLibro.año_de_lanzamiento" type="number" placeholder="Año" />
    <input v-model="nuevoLibro.editorial" placeholder="Editorial" />



    <select v-model="nuevoLibro.categoria">
      <option disabled value="">Selecciona categoría</option>
      <option>Novela</option>
      <option>Autobiográfico</option>
      <option>Ciencia Ficción</option>
      <option>Historia</option>
      <option>Educativo</option>
    </select>

    <input v-model.number="nuevoLibro.precio" type="number" placeholder="Precio" />
    <input v-model.number="nuevoLibro.stock" type="number" placeholder="Stock" />
    <input v-model="nuevoLibro.imagen_portada" placeholder="Ruta o URL de imagen" />
    <textarea v-model="nuevoLibro.sinopsis" placeholder="Sinopsis"></textarea>

    <button type="submit">
      {{ nuevoLibro.id ? 'Guardar cambios' : 'Guardar' }}
    </button>

  </form>

</div>
    </div>

    <div v-if="detalleSeleccionado" class="modal-overlay" @click="detalleSeleccionado = null">
      <div class="modal-content" @click.stop>
        <button class="btn-cerrar" type="button" @click="detalleSeleccionado = null">✖</button>

        <h3>{{ detalleSeleccionado.nombre }}</h3>

        <img :src="detalleSeleccionado.imagen_portada" width="200" />

        <p><strong>Autor:</strong> {{ detalleSeleccionado.autor }}</p>
        <p><strong>Año:</strong> {{ detalleSeleccionado.año_de_lanzamiento }}</p>
        <p><strong>Editorial:</strong> {{ detalleSeleccionado.editorial }}</p>
        <p><strong>Categoría:</strong> {{ detalleSeleccionado.categoria }}</p>
        <p><strong>Precio:</strong> ${{ detalleSeleccionado.precio }}</p>
        <p><strong>Stock:</strong> {{ detalleSeleccionado.stock }}</p>
        <p><strong>Sinopsis:</strong></p>
        <p>{{ detalleSeleccionado.sinopsis }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import data from '../data/libros.json'
import Libro from '../components/Libro.vue'
import Navbar from '../components/Navbar.vue'

export default {
  components: {
    Libro,
    Navbar
  },

  data() {
    return {
      libros: data,
      carrito: [],
      detalleSeleccionado: null,
      mostrarFormulario: false,
      errorFormulario: '',
      busqueda: '',
      categoriaSeleccionada: '',
      claveAdmin: '1234',
      nuevoLibro: {
        id: null,
        nombre: '',
        autor: '',
        año_de_lanzamiento: '',
        editorial: '',
        precio: 0,
        stock: 0,
        categoria: '',
        sinopsis: '',
        imagen_portada: ''
      }
    }
  },

  mounted() {
    const guardados = localStorage.getItem('libros')
    if (guardados) {
      this.libros = JSON.parse(guardados)
    }
  },

  computed: {
    librosFiltrados() {
      return this.libros.filter((libro) => {
        const coincideBusqueda =
          libro.nombre.toLowerCase().includes(this.busqueda.toLowerCase()) ||
          libro.autor.toLowerCase().includes(this.busqueda.toLowerCase())

        const coincideCategoria =
          this.categoriaSeleccionada === '' ||
          libro.categoria === this.categoriaSeleccionada

        return coincideBusqueda && coincideCategoria
      })
    },

    total() {
      return this.carrito.reduce((sum, item) => sum + item.precio, 0)
    },

    carritoAgrupado() {
      const mapa = {}

      this.carrito.forEach((item) => {
        if (!mapa[item.id]) {
          mapa[item.id] = { ...item, cantidad: 1 }
        } else {
          mapa[item.id].cantidad++
        }
      })

      return Object.values(mapa)
    },

    totalCantidad() {
      return this.carrito.length
    }
  },

  methods: {
    abrirFormularioNuevo() {
      this.errorFormulario = ''
      this.nuevoLibro = {
        id: null,
        nombre: '',
        autor: '',
        año_de_lanzamiento: '',
        editorial: '',
        precio: 0,
        stock: 0,
        categoria: '',
        sinopsis: '',
        imagen_portada: ''
      }
      this.mostrarFormulario = true
    },

    irADetalle(libro) {
  this.$router.push(`/libros/${libro.id}`)
},

    agregarAlCarrito(libro) {
      this.carrito.push(libro)
    },

    eliminarDelCarrito(item) {
      const index = this.carrito.findIndex((p) => p.id === item.id)
      if (index !== -1) {
        this.carrito.splice(index, 1)
      }
    },

    vaciarCarrito() {
      this.carrito = []
    },

    verDetalle(libro) {
      this.detalleSeleccionado = libro
    },

    agregarLibro() {
      if (!this.nuevoLibro.nombre || !this.nuevoLibro.autor) {
        this.errorFormulario = 'Debes completar nombre y autor'
        return
      }

      if (this.nuevoLibro.id) {
        this.libros = this.libros.map((libro) =>
          libro.id === this.nuevoLibro.id ? { ...this.nuevoLibro } : libro
        )
      } else {
        const nuevo = {
          ...this.nuevoLibro,
          id: Date.now()
        }
        this.libros = [...this.libros, nuevo]
      }

      this.errorFormulario = ''
      this.mostrarFormulario = false

      this.nuevoLibro = {
        id: null,
        nombre: '',
        autor: '',
        año_de_lanzamiento: '',
        editorial: '',
        precio: 0,
        stock: 0,
        categoria: '',
        sinopsis: '',
        imagen_portada: ''
      }
    },

    editarLibro(libro) {
      const clave = prompt('Ingrese contraseña')

      if (clave !== this.claveAdmin) {
        alert('Contraseña incorrecta')
        return
      }

      this.errorFormulario = ''
      this.nuevoLibro = { ...libro }
      this.mostrarFormulario = true
    },

    eliminarLibro(libro) {
      if (!confirm('¿Está seguro que quiere eliminar el libro? Roxana se va a enojar 😄')) {
        return
      }

      const clave = prompt('Ingrese contraseña')

      if (clave !== this.claveAdmin) {
        alert('Contraseña incorrecta')
        return
      }

      this.libros = this.libros.filter((l) => l.id !== libro.id)
    }
  },

  watch: {
    libros: {
      handler(nuevosLibros) {
        localStorage.setItem('libros', JSON.stringify(nuevosLibros))
      },
      deep: true
    }
  }
}
</script>

<style>
body {
  background: #f4f6fb;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  margin: 0;
}

.layout {
  display: flex;
  gap: 30px;
  padding: 20px;
}

.catalogo {
  flex: 3;
}

.carrito {
  flex: 1;
  border-left: 2px solid #ccc;
  padding-left: 15px;
  background: #f9f9f9;
  border-radius: 10px;
  position: sticky;
  top: 20px;
  height: fit-content;
}

.barra-superior {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
  margin: 15px 0;
}

input,
select,
textarea {
  padding: 6px;
  margin: 5px;
  border-radius: 6px;
  border: 1px solid #ccc;
}

textarea {
  min-height: 90px;
  resize: vertical;
}

.contenedor-libros {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 20px;
}

.tarjeta-libro {
  background: white;
  padding: 10px;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
}

.tarjeta-libro img {
  display: block;
  margin: 0 auto 10px;
}

.contenedor-botones {
  display: flex;
  justify-content: center;
  gap: 5px;
  margin-bottom: 10px;
}

.contenedor-botones button {
  border: none;
  background: #eee;
  padding: 5px;
  border-radius: 5px;
  cursor: pointer;
}

.contenedor-botones button:hover {
  background: #ccc;
}

.item-carrito {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.item-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.nombre {
  font-weight: bold;
}

.cantidad {
  font-size: 12px;
  color: gray;
}

.item-precio {
  font-weight: bold;
}

.total {
  text-align: right;
  font-size: 16px;
  font-weight: bold;
  margin-top: 10px;
}

.carrito > button {
  margin-top: 10px;
  width: 100%;
  padding: 8px;
  border: none;
  background: #2a3f8f;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}

.carrito button:hover {
  background: #1f2f6b;
}

.item-carrito button {
  width: 24px;
  height: 24px;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: #eee;
  border-radius: 50%;
  cursor: pointer;
}

.item-carrito button:hover {
  background: red;
  color: white;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-content {
  position: relative;
  background: white;
  padding: 20px;
  border-radius: 10px;
  width: 320px;
  text-align: center;
}

.btn-cerrar {
  position: absolute;
  top: 10px;
  right: 10px;
  border: none;
  background: rgba(0, 0, 0, 0.1);
  font-size: 22px;
  color: black;
  width: 35px;
  height: 35px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}

.btn-cerrar:hover {
  background: red;
  color: white;
}
</style>