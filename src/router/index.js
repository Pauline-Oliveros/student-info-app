import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import StudentList from '../pages/StudentList.vue'
import AddStudent from '../pages/AddStudent.vue'
import About from '../pages/About.vue'
import Contact from '../pages/Contact.vue'


const routes = [
{ path: '/', component: Home },
{ path: '/students', component: StudentList },
{ path: '/add', component: AddStudent },
{ path: '/about', component: About },
{ path: '/contact', component: Contact }
]


export default createRouter({
history: createWebHistory(),
routes
})