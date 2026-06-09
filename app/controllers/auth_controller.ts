import User from '#models/user'
import hash from '@adonisjs/core/services/hash'

export default class AuthController {

  async register({ request }) {

    const data = request.only([
      'nome',
      'email',
      'password'
    ])

    data.password = await hash.make(data.password)

    const user = await User.create(data)

    return user
  }

  async login({ request, auth }) {

    const { email, password } = request.only([
      'email',
      'password'
    ])

    const token = await auth.use('api').attempt(email, password)

    return token
  }

}