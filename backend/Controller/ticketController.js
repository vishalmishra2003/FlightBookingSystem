// controllers/ticketController.js
const Ticket = require("../Models/ticketModal");
const User = require("../Models/userModal");

// Ticket Booking
exports.bookTicket = async (req, res) => {
    try {
        const { ticketId, userId, bookedSeats } = req.body;

        // Find the ticket by its ID
        const ticket = await Ticket.findById(ticketId);
        if (!ticket) {
            return res.status(404).json({ message: "Flight not found" });
        }

        // Check if any of the booked seats are already taken
        const alreadyBooked = ticket.bookedSeats.filter(seat => bookedSeats.includes(seat));
        if (alreadyBooked.length > 0) {
            return res.status(400).json({ message: `Seats already booked: ${alreadyBooked.join(', ')}` });
        }

        // Assign the seats and update the ticket's status
        ticket.bookedSeats.push(...bookedSeats);
        ticket.status = "booked";
        await ticket.save();

        // Link the ticket to the user and update seatNumbers
        await User.findByIdAndUpdate(userId, {
            $push: {
                ticketsBooked: ticket._id,
                seatNumbers: { $each: bookedSeats }
            }
        });

        res.status(200).json({ message: "Booking successful", ticket });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


exports.createTicket = async (req, res) => {
    try {
        const { flightNumber, source, destination, dateTime, journeyDuration, noOfSeats, price } = req.body;

        const ticket = new Ticket({
            flightNumber,
            source,
            destination,
            dateTime,
            journeyDuration,
            noOfSeats,
            price
        });

        await ticket.save();
        res.status(201).json(ticket);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all Tickets
exports.getAllTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find().populate("user", "fullName email");
        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get single Ticket by ID
exports.getTicketById = async (req, res) => {
    try {
        const { id } = req.params;
        const ticket = await Ticket.findById(id).populate("user", "fullName email");
        if (!ticket) return res.status(404).json({ message: "Ticket not found" });
        res.json(ticket);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Ticket
exports.updateTicket = async (req, res) => {
    try {
        const { flightNumber, source, destination, dateTime, journeyDuration, noOfSeats, price, status, seatNumbers } = req.body;

        const ticket = await Ticket.findByIdAndUpdate(
            req.params.id,
            { flightNumber, source, destination, dateTime, journeyDuration, noOfSeats, price, status, seatNumbers },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!ticket) return res.status(404).json({ message: "Ticket not found" });
        res.json(ticket);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete Ticket
exports.deleteTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findByIdAndDelete(req.params.id);
        if (!ticket) return res.status(404).json({ message: "Ticket not found" });

        // Remove ticket reference from User
        await User.findByIdAndUpdate(ticket.user, {
            $pull: { ticketsBooked: ticket._id, seatNumbers: { $in: ticket.seatNumbers } },
        });

        res.json({ message: "Ticket deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Ticket.find({ bookedSeats: { $exists: true, $not: { $size: 0 } } })
            .populate("user", "fullName email")
            .sort({ dateTime: 1 });

        res.status(200).json({
            success: true,
            count: bookings.length,
            bookings,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching bookings",
            error: error.message,
        });
    }
};

// ✅ Get Dashboard Stats
exports.getDashboardStats = async (req, res) => {
    try {
        // total trips
        const tripCount = await Ticket.countDocuments();

        // total bookings (sum of bookedSeats.length)
        const tickets = await Ticket.find();
        let totalBookings = 0;
        tickets.forEach(ticket => {
            totalBookings += ticket.bookedSeats ? ticket.bookedSeats.length : 0;
        });

        // upcoming departures
        const upcomingDepartures = await Ticket.countDocuments({
            dateTime: { $gte: new Date() }
        });

        res.status(200).json({
            success: true,
            tripCount,
            totalBookings,
            upcomingDepartures,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching dashboard stats",
            error: error.message,
        });
    }
};