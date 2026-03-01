import Vue from 'vue'
import Vuex from 'vuex'
import axios from 'axios'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    // 所有任务列表
    list: [],
    // 文本框的内容
    inputValue: 'abc',
    // 下一个Id
    nextId: 5,
    // 不同类别的视图
    viewKey: 'all'
  },
  getters: {
    // 统计未完成的任务的条数
    unDoneLength(state) {
      return state.list.filter(item => item.done === false).length
    },
    // 根据不同类别返回不同的视图list
    infoList(state) {
      if (state.viewKey === 'all') {
        return state.list
      } else if (state.viewKey === 'undone') {
        return state.list.filter(item => item.done === false)
      } else if (state.viewKey === 'done') {
        return state.list.filter(item => item.done === true)
      }
      return state.list
    }
  },
  mutations: {
    initList: (state, list) => {
      state.list = list
    },
    // 为 store 中的 inputValue 赋值
    setInputValue: (state, value) => {
      state.inputValue = value
    },
    // 添加列表项
    addItem: (state) => {
      const obj = {
        id: state.nextId,
        info: state.inputValue.trim(),
        done: false
      }
      state.list.push(obj)
      state.nextId++
      state.inputValue = ''
    },
    // 根据Id删除对应的任务事项
    removeItem: (state, id) => {
      // 根据Id查找对应项的索引
      const i = state.list.findIndex(item => {
        return item.id === id
      })
      // 根据索引，删除对应的元素
      if (i !== -1) {
        state.list.splice(i, 1)
      }
    },
    // 修改列表项的选中状态
    changeStatus: (state, param) => {
      const i = state.list.findIndex(item => {
        return item.id === param.id
      })
      if (i !== -1) {
        state.list[i].done = param.status
      }
    },
    // 清除已完成的任务
    cleanDone: (state) => {
      state.list = state.list.filter(item => item.done === false)
    },
    // 修改视图的关键字
    changeViewKey: (state, key) => {
      state.viewKey = key
    }
  },
  actions: {
    getList(context) {
      axios.get('/list.json').then(({ data }) => {
        // console.log(data)
        context.commit('initList', data)
      })
    }
  },
  modules: {
  }
})
