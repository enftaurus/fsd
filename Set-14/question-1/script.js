function isPalindrome(str) {
  // remove spaces/symbols and make lowercase
  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, '')
  const reversed = clean.split('').reverse().join('')
  return clean === reversed
}

console.log(isPalindrome('madam'))   // true
console.log(isPalindrome('hello'))   // false
console.log(isPalindrome('Nurses run')) // true

function check() {
  const text = document.getElementById('word').value
  const result = isPalindrome(text) ? 'is a palindrome' : 'is not a palindrome'
  document.getElementById('result').innerText = `"${text}" ${result}`
}
