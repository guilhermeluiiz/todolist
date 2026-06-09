import router from '@adonisjs/core/services/router'

router.post('/register', 'AuthController.register')
router.post('/login', 'AuthController.login')

router.group(() => {

router.get('/tasks', 'TasksController.index')

router.post('/tasks', 'TasksController.store')

router.put('/tasks/:id', 'TasksController.update')

router.delete('/tasks/:id', 'TasksController.destroy')

}).middleware('auth')