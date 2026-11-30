// Functional component
function ContactList({ contacts, onDelete }) {
  if (contacts.length === 0) {
    return <p>No contacts added.</p>
  }

  return (
    <ul className="list">
      {contacts.map(({ id, name, phone, email }) => (
        <li key={id}>
          <div>
            <b>{name}</b>
            <br />
            <small>{`${phone} | ${email || 'no email'}`}</small>
          </div>
          <button onClick={() => onDelete(id)}>Delete</button>
        </li>
      ))}
    </ul>
  )
}

export default ContactList
