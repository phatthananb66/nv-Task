<template>
  <div class="container">

    <h1>Create Task</h1>

    <form @submit.prevent="createTask">

      <p>Title</p>
      <input v-model="task.title" />

      <p>Description</p>
      <input v-model="task.description" />

      <p>Status</p>
      <input v-model="task.status" />

      <p>Priority</p>
      <input type="number" v-model="task.priority" />

      <p>Due Date</p>
      <input type="date" v-model="task.dueDate" />

      <br><br>
      <button type="submit">Create</button>

    </form>

  </div>
</template>

<script>
import TasksService from '../../services/TasksService'

export default {

  data () {
    return {
      task: {
        title: '',
        description: '',
        status: '',
        priority: 1,
        dueDate: ''
      }
    }
  },

  methods: {

    async createTask () {

      try {

        await TasksService.post(this.task)

        alert("Create Task Success")

        this.$router.push({
          name: 'tasks'
        })

      } catch (err) {

        console.log(err)
        alert("Error creating task")

      }

    }

  }

}
</script>