const isAuthenController = require('./controllers/isAuthenController')
const UserController = require('./controllers/UserController')
const UserAuthenController = require('./controllers/UserAuthenController')
const BlogController = require('./controllers/BlogController')
const UploadController = require('./controllers/UploadController')

const TaskController = require('./controllers/TaskController')
const fileUploadMiddleware = require('./middleware/fileUpload')

module.exports = (app) => {

  // ---------------- USER ----------------
  app.get('/users', isAuthenController, UserController.index)
  app.post('/user', UserController.create)
  app.put('/user/:userId', UserController.put)
  app.delete('/user/:userId', UserController.remove)
  app.get('/user/:userId', UserController.show)

  app.post('/login', UserAuthenController.login)
  app.post('/register', UserAuthenController.register)

  // ---------------- BLOG ----------------
  app.post('/blog', BlogController.create)
  app.put('/blog/:blogId', BlogController.put)
  app.delete('/blog/:blogId', BlogController.remove)
  app.get('/blog/:blogId', BlogController.show)
  app.get('/blogs', BlogController.index)

  // ---------------- FILE UPLOAD ----------------
  app.post('/upload', fileUploadMiddleware, UploadController.upload)
  app.post('/upload/delete', UploadController.deleteFile)

  // ---------------- TASK ----------------
  app.post('/tasks', TaskController.create)
  app.put('/tasks/:taskId', TaskController.put)
  app.delete('/tasks/:taskId', TaskController.remove)
  app.get('/tasks/:taskId', TaskController.show)
  app.get('/tasks', TaskController.index)
}