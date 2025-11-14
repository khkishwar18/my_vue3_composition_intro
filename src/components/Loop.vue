<template>
    <div>
        <h3> V-For Looping</h3>
        <ul>
            <li v-for = "(book, index) in books" :key= "index">{{ index }} -- {{ parentMessage }} -- {{ book.title }}</li>
        </ul>
        <ul>
            <li v-for="(value, key, index) in myObject" :key= "index">{{ value }}</li>
        </ul>
</div>
<div v-for="n in 10" :key="n">
 {{ n }} --  My Vue 3
</div>
</template>
<script setup>
import {ref,reactive} from 'vue';
const parentMessage = ref('Parent');
const books = reactive([
    {title: 'Book1'},
    {title: 'Book2'},
    {title: 'Book3'},
    {title: 'Book4'}
    ]);
    const myObject = reactive({
     title: 'My Title',
     author: 'My Author'
    })
</script>