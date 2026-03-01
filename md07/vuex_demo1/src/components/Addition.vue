<template>
  <div>
    <!--<h3>当前最新的count值为：{{ $store.state.count }}</h3>-->
    <h3>{{$store.getters.showNum}}</h3>
    <button @click="btnHandler1">加1</button>
    <button @click="btnHandler2">加N</button>
    <button @click="btnHandler3">延时加1</button>
    <button @click="btnHandler4">延时加N</button>
  </div>
</template>

<script>
export default {
  name: 'Addition',
  data() {
    return {}
  },
  methods: {
    btnHandler1() {
      this.$store.commit('add')
    },
    btnHandler2() {
      this.$store.commit('addN', 3)
    },
    // 异步地让 count 自增 +1
    btnHandler3() {
      // 这里的 dispatch 函数，专门用来触发 action
      this.$store.dispatch('addAsync')
    },
    // 异步地让 count 加N
    btnHandler4() {
      this.$store.dispatch('addNAsync', 5)
    }
  }
}
</script>
