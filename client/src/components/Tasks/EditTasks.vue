<template>

<div>

<h1>Edit Task</h1>

<form @submit.prevent="updateTask">

<input v-model="task.title">

<input v-model="task.description">

<input v-model="task.status">

<button type="submit">Update</button>

</form>

</div>

</template>

<script>

import TasksService from '../../services/TasksService'

export default {

data(){

return{

task:{}

}

},

async created(){

const res = await TasksService.show(this.$route.params.taskId)

this.task = res.data

},

methods:{

async updateTask(){

await TasksService.put(this.task)

this.$router.push('/tasks')

}

}

}

</script>