<template>
    <div>
        <h2>Props Example</h2>
        <h3>{{ title }} - {{ id }}</h3>
    </div>
</template>
<script setup>
const props = defineProps({
    title: String,
    id: Number
});
</script>