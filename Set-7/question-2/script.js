// Student object
const student = {
  name: 'Rahul',
  age: 20,
  marks: {
    maths: 85,
    physics: 78,
    chemistry: 90,
  },
  // method inside object
  getTotal: function () {
    return this.marks.maths + this.marks.physics + this.marks.chemistry
  },
}

console.log('Name  :', student.name)
console.log('Age   :', student.age)
console.log('Marks :')
for (const subject in student.marks) {
  console.log(`   ${subject} - ${student.marks[subject]}`)
}
console.log('Total :', student.getTotal())
console.log('Average:', (student.getTotal() / 3).toFixed(2))

// show on web page also (when opened in browser)
if (typeof document !== 'undefined') {
  document.getElementById('output').innerHTML = `
    <p><b>Name:</b> ${student.name}</p>
    <p><b>Age:</b> ${student.age}</p>
    <p><b>Maths:</b> ${student.marks.maths}</p>
    <p><b>Physics:</b> ${student.marks.physics}</p>
    <p><b>Chemistry:</b> ${student.marks.chemistry}</p>
    <p><b>Total:</b> ${student.getTotal()}</p>
  `
}
