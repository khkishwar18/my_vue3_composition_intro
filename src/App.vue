
<template>
  <HeaderComponents></HeaderComponents>
  <div class="container">
    <div class="row">
      <div class="col-md-12">
       <router-view></router-view>
      </div>
    </div>
  </div>
</template>
<script setup>
import HeaderComponents from './components/HeaderComponents.vue';
</script>

