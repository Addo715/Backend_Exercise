const express = require('express')
const path = require('path')
const server = express()

// Middleware to parse form data
server.use(express.urlencoded({ extended: true }))

// Serve static files
server.use(express.static('public'))

// Controller to serve homepage
const data = (req, res) => {
  const finder = path.join(__dirname, "public", "index.html")
  res.sendFile(finder)
}

// Controller for login form
const Loginpage = (req, res) => {
  const { username, password } = req.body
  console.log("Your information has been received successfully:", username, password)
  res.send('Login Completed')
}

// Routes
server.get('/', data)
server.post('/login', Loginpage)  

// Start server
server.listen(8000, () => console.log(' Server is live on port 8000'))
