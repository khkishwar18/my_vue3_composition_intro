<template>
    <div class="text-center">
<div> {{ counterData.title }}</div>
<div>
<button @click.prevent="decreaseCounter()">-</button>
<span>{{ counterData.count }}</span>
<button @click.prevent="increaseCounter()">+</button>
</div>
<div> 
    <div>The Year Value is: {{ isLeapYear }}</div>
    <label>Reactive Title:</label>
    <input type="text" v-model="counterData.title">
</div>
</div>

</template>

<script setup>
 import {computed, reactive,ref } from 'vue';
 //const counterTitle = ref('My Composition Counter')
 const counterData = reactive({
 count : 2000,
 title: 'My Reactive Counter'
 })
const isLeapYear = computed(()=>{
    return counterData.count%4===0?'Leap Year':'Not Leap Year';
})
 const decreaseCounter=()=>{
 counterData.count--;
 }
 const increaseCounter=()=>{
 counterData.count++;
 }
</script>

<style>
.text-center {
    text-align: center;

}
</style>
