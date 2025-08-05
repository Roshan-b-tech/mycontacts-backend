const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");

const getContacts = asyncHandler(async (req, res) => {
    const contacts = Contact.find();
    res.status(200).json({ message: "Get all contacts" });

});

const createContact = asyncHandler(async (req, res) => {
    console.log("Req Body is", req.body)
    const { name, contact, email } = req.body;

    if (!name || !email || !contact) {
        res.status(400);
        throw new Error("All fields are mandotary")
    }
    res.status(201).json({ message: "Create Contacts" });

});

const getContact = asyncHandler(async (req, res) => {
    res.status(200).json({ message: `Get contact for : ${req.params.id}` });

});
const updateContact = asyncHandler(async (req, res) => {
    res.status(200).json({ message: `Update contact for : ${req.params.id}` });

});
const deleteContact = asyncHandler(async (req, res) => {
    res.status(200).json({ message: `Delete contact for : ${req.params.id}` });

});



module.exports = { getContacts, createContact, getContact, updateContact, deleteContact };