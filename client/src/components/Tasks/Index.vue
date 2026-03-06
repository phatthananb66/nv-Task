<template>
<div>
<h1>Tasks</h1>

<router-link to="/task/create">
<button>สร้าง Task</button>
</router-link>

<div v-for="task in tasks" :key="task.id">

<p>ID: {{task.id}}</p>
<p>Title: {{task.title}}</p>
<p>Status: {{task.status}}</p>

<router-link :to="'/task/' + task.id">
<button>ดู</button>
</router-link>

<router-link :to="'/task/edit/' + task.id">
<button>แก้ไข</button>
</router-link>

<button @click="deleteTask(task)">
ลบ
</button>

<hr>

</div>

</div>
</template>

<script>
import TasksService from '../../services/TasksService'

export default {

data () {
return {
tasks: []
}
},

async created () {
this.tasks = (await TasksService.index()).data
},

methods: {

async deleteTask (task) {

let result = confirm("Want to delete?")

if(result){

await TasksService.delete(task)
this.tasks = (await TasksService.index()).data

}

}

}

}
</script>