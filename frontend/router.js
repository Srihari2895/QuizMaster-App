import { login } from './login.js';
import { register } from './register.js';
import { db } from './dashboard.js';
import { alogin } from './admin_login.js';
import { adb } from './admin_dashboard.js';
import { adq } from './ad_quiz.js';
import { quizzes } from './quizzes.js';
import { quiz } from './quiz.js';

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: login },
  { path: '/register', component: register },
  { path: '/dashboard', component: db },
  { path: '/quizzes', component: quizzes },
  { path: '/attendQuiz', component: quiz },
  { path: '/adminLogin', component: alogin },
  { path: '/adminDashboard', component: adb },
  { path: '/ad_quizzes', component: adq },
];

export const router = VueRouter.createRouter({
  history: VueRouter.createWebHashHistory(),
  routes
});