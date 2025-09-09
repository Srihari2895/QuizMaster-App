import { router } from './router.js';


const app = Vue.createApp({
    template: `
    <router-view></router-view>
    `,
    data() {
        return {
            msg: 'Welcome to the Vue.js App!'
        };
    },

    methods: {
        greet() {
            console.log('Hello from the Vue.js app!');
        }
    }
})

app.config.warnHandler = () => {};

app.use(router);
app.mount('#app');