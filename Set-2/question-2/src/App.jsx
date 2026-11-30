import { useState } from 'react'
import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'

function App() {
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Rahul Sharma', phone: '9876543210', email: 'rahul@gmail.com' },
  ])

  const addContact = (contact) => {
    setContacts([...contacts, { ...contact, id: Date.now() }])
  }

  const deleteContact = (id) => {
    setContacts(contacts.filter((c) => c.id !== id))
  }

  return (
    <div className="container">
      {/* JSX template for header */}
      <header>
        <h1>Contact Manager</h1>
        <p>{`Total contacts: ${contacts.length}`}</p>
      </header>
      <ContactForm onAdd={addContact} />
      <ContactList contacts={contacts} onDelete={deleteContact} />
    </div>
  )
}

export default App
