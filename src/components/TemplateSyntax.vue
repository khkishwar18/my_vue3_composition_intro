<template>
<div>Message: {{ message }} </div>
<div v-html="msg"> </div>
<div :id="dynamicId"></div>
<div v-bind="ObjAttr" :[titleAtrr]="titleValue">My Container</div>
<div @[eventName]="ChangeTitle()">{{ message?'Yes':'No' }}</div>
</template>

<script setup>
const eventName = 'click'
const message = 'My Message'
const msg = '<h3> My message </h3>'
const titleAtrr='tile';
const titleValue ='This is title';
const dynamicId = 'my-id'
const ObjAttr = {
    id: dynamicId,
    class: 'container'
}
const ChangeTitle=()=>{
    alert('You clicked!', message)
}

</script>