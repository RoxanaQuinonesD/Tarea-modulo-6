<template>
  <div class="layout">
    <div class="catalogo">

      <h2>{{ libro.nombre }}</h2>

      <img :src="libro.imagen_portada" width="200" />

      <p><strong>Autor:</strong> {{ libro.autor }}</p>
      <p><strong>Año:</strong> {{ libro.año_de_lanzamiento }}</p>
      <p><strong>Editorial:</strong> {{ libro.editorial }}</p>
      <p><strong>Categoría:</strong> {{ libro.categoria }}</p>
      <p><strong>Precio:</strong> ${{ libro.precio }}</p>
      <p><strong>Stock:</strong> {{ libro.stock }}</p>

      <p><strong>Sinopsis:</strong></p>
      <p>{{ libro.sinopsis }}</p>

      <button @click="$router.back()">Volver</button>

    </div>
  </div>
</template>

<script>

export default {
  props: ['id'],

  computed: {
    libro() {
      const guardados = localStorage.getItem('libros')
      const libros = guardados ? JSON.parse(guardados) : []

      return libros.find(l => l.id == this.id) || {}
    }
  }
}
</script>