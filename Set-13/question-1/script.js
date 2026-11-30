function findLargest(arr) {
  let largest = arr[0]
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i]
    }
  }
  return largest
}

function showLargest() {
  const input = document.getElementById('numbers').value
  // convert "4, 9, 2" into [4, 9, 2]
  const arr = input.split(',').map((n) => Number(n.trim())).filter((n) => !isNaN(n) && input.trim() !== '')

  if (arr.length === 0) {
    document.getElementById('result').innerText = 'Please enter some numbers'
    return
  }
  document.getElementById('result').innerText = `Largest number in [${arr}] is ${findLargest(arr)}`
}
