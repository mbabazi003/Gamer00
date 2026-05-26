import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import NavBar from './components/Navbar.vue'
import FooterPage from './components/footerpage.vue'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
 
const app = createApp(App)

app.use(router)

// Register only layout/global components
app.component('NavBar', NavBar)
app.component('FooterPage', FooterPage)

app.mount('#app')