import { Component } from 'react'

// Class component
class ContactForm extends Component {
  state = { name: '', phone: '', email: '' }

  handleChange = (e) => {
    const { name, value } = e.target // object destructuring
    this.setState({ [name]: value })
  }

  handleSubmit = (e) => {
    e.preventDefault()
    const { name, phone, email } = this.state
    if (!name || !phone) {
      alert('Name and phone are required')
      return
    }
    this.props.onAdd({ name, phone, email })
    this.setState({ name: '', phone: '', email: '' })
  }

  render() {
    const { name, phone, email } = this.state
    return (
      <form onSubmit={this.handleSubmit}>
        <input name="name" placeholder="Name" value={name} onChange={this.handleChange} />
        <input name="phone" placeholder="Phone" value={phone} onChange={this.handleChange} />
        <input name="email" placeholder="Email" value={email} onChange={this.handleChange} />
        <button type="submit">Add Contact</button>
      </form>
    )
  }
}

export default ContactForm
