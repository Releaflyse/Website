import { createSSRApp } from "vue";
import App from "./App.vue";
import "./base.css";

const app = createSSRApp(App);
app.mount("#app");
