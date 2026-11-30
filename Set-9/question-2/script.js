function countWords(str) {
  const words = str.trim().split(/\s+/)
  return str.trim() === '' ? 0 : words.length
}

// sample outputs (shown in console / when run with node)
console.log(countWords('Hello world'))                 // 2
console.log(countWords('  JavaScript   is   fun  '))  // 3
console.log(countWords(''))                            // 0

// used by index.html
function showCount() {
  const text = document.getElementById('text').value
  document.getElementById('result').innerText = `Number of words: ${countWords(text)}`
}
