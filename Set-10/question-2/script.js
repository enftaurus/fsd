function findMaxMin(arr) {
  let max = arr[0]
  let min = arr[0]
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i]
    if (arr[i] < min) min = arr[i]
  }
  return { max, min }
}

const numbers = [12, 45, 3, 67, 23, 8]
const result = findMaxMin(numbers)
console.log('Array  :', numbers)
console.log('Maximum:', result.max)
console.log('Minimum:', result.min)

// Short way using built-in Math functions
console.log('Using Math.max:', Math.max(...numbers))
console.log('Using Math.min:', Math.min(...numbers))
