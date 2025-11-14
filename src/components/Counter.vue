<template>
<div class="text-center"> My Option Counter Example</div>
<div class="text-center">
<button @click.prevent="decreaseCounter()">-</button>
<span>{{ counter }}</span>
<button @click.prevent="increaseCounter()">+</button>
</div>
</template>

<script>
export default {
    data(){
        return{
            counter:0,
        }
    },
    methods: {
        increaseCounter(){
            this.counter++;
        },
        decreaseCounter(){
            this.counter--;
        }
    }
}
</script>

<style>
.text-center {
    text-align: center;

}
</style>
