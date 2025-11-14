<template>
    <div>Composable Function </div>
    <div> The Mouse Position is at: {{ x }} and {{ y }}</div>
</template>
<script setup>
import { useMouse } from '../mouse';

const { x,y }  = useMouse();
</script>