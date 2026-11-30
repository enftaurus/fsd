let count = 0
const countText = document.getElementById('count')

function updateCount() {
  countText.innerText = count
  countText.style.color = count < 0 ? 'red' : count > 0 ? 'green' : 'black'
}

document.getElementById('inc').addEventListener('click', () => {
  count++
  updateCount()
})

document.getElementById('dec').addEventListener('click', () => {
  count--
  updateCount()
})
