<script setup>
const routes = [
  'Home',
  'Libros'
]
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
    <div class="container">
      <a class="navbar-brand" href="#">Editorial Nova</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav">
          <li class="nav-item" v-for="route in routes" :key="route">
           <RouterLink 
  class="nav-link" 
  active-class="active" 
  :to="{ name: route }">
  {{ route }}
</RouterLink>

          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped></style>