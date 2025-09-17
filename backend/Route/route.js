const express = require("express");
const router = express.Router();

const { loginUser, getAllUsers, getUserById, registerUser, getUserBookings } = require("../Controller/userController");

const { createTicket, getAllTickets, getTicketById, updateTicket, deleteTicket, bookTicket, getDashboardStats, getAllBookings } = require("../Controller/ticketController");

const auth = require("../Middleware/authMiddleware");

router.post('/register', registerUser)
router.post('/login', loginUser)
router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);

// ✅ Only Admins can manage tickets
router.post("/tickets", createTicket); //, auth(["admin"])
router.get("/tickets", getAllTickets);
router.put("/tickets/:id", auth(["admin"]), updateTicket);
router.delete("/tickets/:id", deleteTicket);//,auth(["admin"])

// 👤 Anyone can view their own ticket (or make it stricter if you want)
router.get("/tickets/:id", getTicketById);
router.post("/bookTicket", bookTicket); //auth(["admin", "user"]),
router.get("/getUserBookings/:id", getUserBookings);
router.get("/getAllBookings", getAllBookings);
router.get("/getDashboardStats", getDashboardStats);

module.exports = router;