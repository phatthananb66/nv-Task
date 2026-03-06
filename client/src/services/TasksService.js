import Api from './Api'

export default {

  index () {
    return Api().get('tasks')
  },

  show (id) {
    return Api().get('task/' + id)
  },

  post (task) {
    return Api().post('task', task)
  },

  put (id, task) {
    return Api().put('task/' + id, task)
  },

  delete (id) {
    return Api().delete('task/' + id)
  }

}