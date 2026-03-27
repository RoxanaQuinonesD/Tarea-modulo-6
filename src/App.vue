<<template>
 <form @submit.prevent>

  <pre>{{ libros }}</pre>

    <h1>BookList</h1>

   <input v-model="titulo" @keydown.enter="agregarLibro" placeholder="Título del libro">
    <input v-model="autor" placeholder="Autor">

  <textarea v-model="descripcion" placeholder="Descripción"></textarea>

    <select v-model="categoria">
      <option disabled value="">Seleccione categoría</option>
      <option>Autobiográfico</option>
      <option>Ficción</option>
      <option>Educativo</option>
    </select>

    <button type="submit" @click="agregarLibro">Agregar libro</button>

    <p v-if="libros.length === 0">No hay libros disponibles</p>
    <p v-show="libros.length > 0">Lista de libros</p>

    <div v-for="(libro, index) in libros" :key="libro.titulo">
      <Libro 
        v-bind:titulo="libro.titulo"
        v-bind:autor="libro.autor"
        v-bind:categoria="libro.categoria"
        v-bind:descripcion="libro.descripcion"
      />
      <button type="button" @click="eliminarLibro(index)">Eliminar</button>
    </div>

  </form>
</template>

<script>
import Libro from './components/Libro.vue'

export default {
  components: {
    Libro
  },
  data() {
    return {
      libros: [],
      titulo: "",
      autor: "",
      categoria: "",
      descripcion: ""
    }
  },
  methods: {
    agregarLibro() {
      if (this.titulo !== "" && this.autor !== "" && this.categoria !== "") {
        this.libros.push({
          titulo: this.titulo,
          autor: this.autor,
          categoria: this.categoria,
          descripcion: this.descripcion
        })

        this.titulo = ""
        this.autor = ""
        this.categoria = ""
        this.descripcion = ""
      }
    },
    eliminarLibro(index) {
      this.libros.splice(index, 1)
    }
  }
}
</script>

<style>
</style>