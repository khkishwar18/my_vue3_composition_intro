<template>
    <h2>Data Binding Input</h2>
    <div>
        <input type="text" v-model="count">
        <button @click="incrementCount()">Counter</button>
        <div>{{ count }}</div>
        <div>
            <input type="checkbox" v-model="check" true-value="yes" false-value="No">
            {{ check }}
        </div>
        <div>
            <input type="radio" value= "One" v-model="radioCheck"/>One
            <input type="radio" Value = "Two" v-model="radioCheck"/>Two
        </div>
        <div>{{ radioCheck }}</div>
        <div>
            <div>Selected Value: {{ selected }}</div>
            <select v-model="selected">
                <option value="0" disabled>Select option</option>
                <option value="a">A</option>
                <option value="b">B</option>
                <option value="c">C</option>
            </select>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
const count = ref('0');
const incrementCount = () =>{
    count.value++;
}
const check = ref(true);
const radioCheck = ref('');
const selected = ref('');
</script>