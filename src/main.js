import { createApp } from 'vue'
import App from './App.vue'
import Counter2 from './components/Counter2.vue';
import TemplateSyntax from './components/TemplateSyntax.vue';
import Counter3 from './components/Counter3.vue';
import ComputedProperty from './components/ComputedProperty.vue';
import ClassComponent from './components/ClassComponent.vue';
import Loop from './components/Loop.vue';
import InputBinding from './components/InputBinding.vue';
import Home from './components/Home.vue';
import Posts from './components/Posts.vue';
import SinglePost from './components/SinglePost.vue';
import NotFound from './components/NotFound.vue';
import {createRouter, createWebHistory} from 'vue-router';


// app.component('Counter2',Counter2)
// app.component('TemplateSyntax',TemplateSyntax)
// app.component('Counter3',Counter3)
// app.component('ComputedProperty',ComputedProperty)
// app.component('ClassComponent',ClassComponent)
// app.component('Loop',Loop)
// app.component('InputBinding',InputBinding)
const routes = [
{path: '/', component: Home},
{path: '/counter2', component: Counter2},
{path: '/counter3', component: Counter3},
{path: '/inputbinding', component: InputBinding},
{path: '/loop', component: Loop},
{path: '/template-syntax', component: TemplateSyntax},
 {
    path: '/posts',
    name: 'posts',
    component: Posts,
    children: [{ path: ':id', name: 'singlePost', component: SinglePost, props: true }]
  },
  //{path: '/posts/:id', component: SinglePost},
{path: '/:pathMatch(.*)', component: NotFound}
]
const router = createRouter({
   history: createWebHistory(),
   routes
});


const app = createApp(App);
app.use(router);
app.mount('#app');
