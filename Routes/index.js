const express = require('express');
const RegisterUser = require('../Controllers/Register.js');
const auth = require('../Middlewares/auth');
const AllNotes = require('../Controllers/AllNotes.js');
const ContactController = require("../Controllers/Contact.js");
const upload = require('../Middlewares/upload.js');
const router = express.Router();
router.post('/register', RegisterUser.RegisterUser);

router.post('/login',RegisterUser.LoginUser);


router.get('/profile', auth, (req, res) => {
    res.json({
        message: "Protected route accessed",
        user: req.user
    });
});

router.post('/createnote', auth, upload.array('files', 5), AllNotes.createNote);
router.get('/allnotes',auth, AllNotes.getAllNotes);
router.get('/note/:id',auth, AllNotes.getNoteById);
router.put('/updatenote/:id', auth, AllNotes.updateNote);
router.delete('/deletenote/:id', auth, AllNotes.deleteNote);
router.delete('/note/:id/file/:filename', auth, AllNotes.deleteFile);

router.post("/contact", ContactController.sendContactMail);

module.exports = router;