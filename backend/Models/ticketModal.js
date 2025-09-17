// models/Ticket.js
const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
    {
        flightNumber: {
            type: String,
            required: true,
            trim: true,
        },
        source: {
            type: String,
            required: true,
            trim: true,
        },
        destination: {
            type: String,
            required: true,
            trim: true,
        },
        dateTime: {
            type: Date,
            required: true,
        },
        journeyDuration: {
            type: String,
            required: true,
        },
        noOfSeats: {
            type: Number,
            required: true,
            min: 1,
        },
        price: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            enum: ["booked", "pending", "cancelled"],
            default: "pending",
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        bookedSeats: [
            {
                type: String,
                required: true,
            },
        ],
    },
    { timestamps: true }
);

module.exports = mongoose.model("Ticket", ticketSchema);