import Task from '#models/task'

export default class TasksController {
  async index({ auth }) {
    return await Task.query().where('user_id', auth.user!.id)
  }

  async store({ request, auth }) {
    const { titulo } = request.only(['titulo'])

    if (!titulo) {
      return {
        error: 'Título obrigatório',
      }
    }

    const task = await Task.create({
      titulo,
      concluida: false,
      userId: auth.user!.id,
    })

    return task
  }

  async update({ params, request, auth }) {
    const task = await Task.query()
      .where('id', params.id)
      .where('user_id', auth.user!.id)
      .firstOrFail()

    task.merge(
      request.only([
        'titulo',
        'concluida',
      ])
    )

    await task.save()

    return task
  }

  async destroy({ params, auth }) {
    const task = await Task.query()
      .where('id', params.id)
      .where('user_id', auth.user!.id)
      .firstOrFail()

    await task.delete()

    return {
      message: 'Tarefa removida',
    }
  }
}