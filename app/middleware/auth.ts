import type { RouteMiddleware } from '#app'

export default defineNuxtRouteMiddleware((): ReturnType<RouteMiddleware> => {
  const { loggedIn } = useUserSession()

  if (!loggedIn.value) {
    return navigateTo('/')
  }
})
