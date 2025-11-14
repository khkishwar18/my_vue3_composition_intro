<template>
    <div class="text-center">
<div> {{ counterTitle }}</div>
<div>
<button @click.prevent="decreaseCounter()">-</button>
<span>{{ counter }}</span>
<button @click.prevent="increaseCounter()">+</button>
</div>
<div> 
    <label>Ref Title:</label>
    <input type="text" v-model="counterTitle">
</div>
</div>

</template>

<script setup>
 import { ref } from 'vue';
 const counterTitle = ref('My Composition Counter')
 const counter= ref(2000);

 const decreaseCounter=()=>{
 counter.value--;
 }
 const increaseCounter=()=>{
 counter.value++;
 }
</script>

<style>
.text-center {
    text-align: center;

}
</style>
