<template>
  <div class="tarjeta-libro">
    <img :src="libro.imagen_portada" width="120" />

    <div class="contenedor-botones">
      <button @click="$emit('agregar', libro)">
        <i class="bi bi-cart-plus"></i>
      </button>

      <button @click="$emit('detalle', libro)">
        <i class="bi bi-search"></i>
      </button>

      <button @click="$emit('eliminar', libro)">🗑️</button>

      <button @click="$emit('editar', libro)">✏️</button>
    </div>

    <h3>{{ libro.nombre }}</h3>
    <p>{{ libro.autor }}</p>
    <p>{{ libro.categoria }}</p>
    <p>Precio: ${{ libro.precio }}</p>
  </div>
</template>

<script>
export default {
  props: ['libro']
}
</script>