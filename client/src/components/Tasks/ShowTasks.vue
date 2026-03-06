<template>

<div>

<h1>Task Detail</h1>

<p>ID: {{task.id}}</p>
<p>Title: {{task.title}}</p>
<p>Description: {{task.description}}</p>
<p>Status: {{task.status}}</p>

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

}

}

</script>