const input = document.getElementById('taskInput')
const list = document.getElementById('taskList')

function addTask() {
  const text = input.value.trim()
  if (text === '') {
    alert('Please enter a task')
    return
  }

  const li = document.createElement('li')
  li.innerHTML = `<span>${text}</span>`

  const delBtn = document.createElement('button')
  delBtn.innerText = 'Delete'
  delBtn.onclick = () => li.remove()

  // click on task to mark it done
  li.querySelector('span').onclick = (e) => e.target.classList.toggle('done')

  li.appendChild(delBtn)
  list.appendChild(li)
  input.value = ''
}

document.getElementById('addBtn').addEventListener('click', addTask)
input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask()
})
