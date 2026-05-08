import API from '../../api/axios'

export const fetchTasksAPI = async () => {
  const { data } = await API.get('/tasks')
  return data
}

export const createTaskAPI = async (taskData) => {
  const { data } = await API.post('/tasks', taskData)
  return data
}

export const updateTaskAPI = async (id, taskData) => {
  const { data } = await API.put(`/tasks/${id}`, taskData)
  return data
}

export const deleteTaskAPI = async (id) => {
  const { data } = await API.delete(`/tasks/${id}`)
  return data
}

export const fetchUsersAPI = async () => {
  const { data } = await API.get('/users')
  return data
}