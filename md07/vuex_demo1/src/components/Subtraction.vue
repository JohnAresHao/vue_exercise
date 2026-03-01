<template>
  <div>
    <!--<h3>当前最新的count值为：{{ $store.state.count }}</h3>-->
    <h3>{{showNum}}</h3>
    <button @click="btnHandler1">减1</button>
    <button @click="btnHandler2">减N</button>
    <button @click="btnHandler3">延时减1</button>
    <button @click="btnHandler4">延时减N</button>
  </div>
</template>

<script>
import { mapState, mapMutations, mapActions, mapGetters } from 'vuex'

export default {
  name: 'Subtraction',
  data() {
    return {}
  },
  computed: {
    ...mapState(['count']),
    ...mapGetters(['showNum'])
  },
  methods: {
    ...mapMutations(['sub', 'subN']),
    ...mapActions(['subAsync', 'subNAsync']),
    btnHandler1() {
      this.sub()
    },
    btnHandler2() {
      this.subN(2)
    },
    btnHandler3() {
      this.subAsync()
    },
    btnHandler4() {
      this.subNAsync(4)
    }
  }
}
</script>
