import $ from 'jquery';
import './css/index1.css';
import './css/index2.less';
import './css/index3.scss';

// Time: 2026-02-27 19:00
$(function() {
    $('li:odd').css('background-color', 'pink');
    $('li:even').css('background-color', 'lightblue');
});

class Person {
    static info = 'test_abc';
}
console.log(Person.info);

//分割线
import Vue from "vue";
//导入单文件组件
import App from "./components/App.vue";
const vm = new Vue({
    el: '#app',
    //通过 render 函数，把指定的组件渲染到 el 区域中
    render: h => h(App)
});
