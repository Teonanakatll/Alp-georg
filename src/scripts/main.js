import '@/styles/global.sass'
import 'locomotive-scroll/dist/locomotive-scroll.css'

import { initSmoothScroll, anchor, mobileMenu } from './utils.js';

// Инициализация плавного скролла
initSmoothScroll();
anchor();
mobileMenu();