const http = require('http')
const { URL } = require('url')
const EventEmitter = require('events')

const menu = [
  { id: 1, name: 'Margherita', category: 'pizza', price: 250 },
  { id: 2, name: 'Farmhouse', category: 'pizza', price: 350 },
  { id: 3, name: 'Veg Burger', category: 'burger', price: 120 },
  { id: 4, name: 'Chicken Burger', category: 'burger', price: 180 },
  { id: 5, name: 'Cold Coffee', category: 'drinks', price: 90 },
]

// EventEmitter
const orderEvents = new EventEmitter()
orderEvents.on('orderReceived', (order) => {
  console.log(`Order received: ${order.qty} x ${order.item} = Rs. ${order.total}`)
})

// Callback for bill calculation
function calculateBill(item, qty, callback) {
  setTimeout(() => {
    if (!item) return callback('Item not found')
    const amount = item.price * qty
    const gst = amount * 0.05
    callback(null, { item: item.name, qty, amount, gst, total: amount + gst })
  }, 300)
}

function sendJSON(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(data))
}

const server = http.createServer((req, res) => {
  const myUrl = new URL(req.url, `http://${req.headers.host}`)
  const path = myUrl.pathname

  if (path === '/' || path === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html' })
    res.end(`
      <h1>About Our Restaurant</h1>
      <p>We serve pizza, burgers and drinks. Order online and get fast delivery.</p>
      <p>Try: <a href="/menu">/menu</a>, <a href="/menu?category=pizza">/menu?category=pizza</a>,
      <a href="/order?id=1&qty=2">/order?id=1&qty=2</a></p>
    `)
  } else if (path === '/menu') {
    // url module to read query ?category=pizza
    const category = myUrl.searchParams.get('category')
    const items = category ? menu.filter((m) => m.category === category) : menu
    sendJSON(res, 200, items)
  } else if (path === '/order') {
    const id = Number(myUrl.searchParams.get('id'))
    const qty = Number(myUrl.searchParams.get('qty')) || 1
    const item = menu.find((m) => m.id === id)

    calculateBill(item, qty, (err, bill) => {
      if (err) return sendJSON(res, 404, { message: err })
      orderEvents.emit('orderReceived', bill)
      sendJSON(res, 200, { message: 'Order placed', bill })
    })
  } else {
    sendJSON(res, 404, { message: 'Page not found' })
  }
})

server.listen(3000, () => console.log('Restaurant server running on http://localhost:3000'))
