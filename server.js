const express = require('express')
const path = require('path')
const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

// In-memory data
let trains = [
	{ id: 'T1', name: 'Rajdhani Express', from: 'City A', to: 'City B', departure: '08:00', availableSeats: 120 },
	{ id: 'T2', name: 'Intercity Superfast', from: 'City C', to: 'City D', departure: '10:30', availableSeats: 80 },
	{ id: 'T3', name: 'Coastal Mail', from: 'City E', to: 'City F', departure: '14:45', availableSeats: 60 },
	{ id: 'T4', name: 'Night Liner', from: 'City G', to: 'City H', departure: '22:15', availableSeats: 50 }
]

let bookings = []

function generatePNR(){
	return 'PNR' + Math.random().toString(36).slice(2,9).toUpperCase()
}

app.get('/api/trains', (req, res) => {
	res.json(trains)
})

app.get('/api/bookings', (req, res) => {
	res.json(bookings)
})

app.post('/api/book', (req, res) => {
	const { trainId, name, age, seats, phone } = req.body || {}
	if(!trainId || !name || !seats || !phone) return res.json({ success: false, error: 'Missing required fields' })
	const train = trains.find(t => t.id === trainId)
	if(!train) return res.json({ success: false, error: 'Train not found' })
	if(train.availableSeats < seats) return res.json({ success: false, error: 'Not enough seats available' })

	train.availableSeats -= seats
	const pnr = generatePNR()
	const booking = {
		pnr,
		trainId,
		trainName: train.name,
		name,
		age,
		seats,
		phone,
		createdAt: new Date().toISOString()
	}
	bookings.push(booking)
	res.json({ success: true, pnr })
})

// Serve static files (index.html) from workspace root
app.use(express.static(path.join(__dirname)))

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))

