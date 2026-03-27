<template>
  <div>
    <h3>{{ titulo }}</h3>
    <p>{{ autor }}</p>
    <p>{{ categoria }}</p>
    <p>{{ descripcion }}</p>
  </div>
</template>

<script>
export default {
  props: ["titulo", "autor", "categoria", "descripcion"]
}
</script>

<style>
</style>