<template>
    <h2>Computed Property</h2>
    <div> Employees Present:{{ isEmployeePresent }}</div>
</template>
<script setup>
import { computed, reactive } from 'vue';

const employees = reactive(['emp1','emp2']);

const isEmployeePresent = computed(()=>{
    return employees.length ?'Yes': 'No';
});
</script>