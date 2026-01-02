const Notes = require('../Models/Notes.js');

exports.createNote = (async (req, res) => {
    const { title, content } = req.body;
    const userId = req.user.userId // Assuming auth middleware adds user info to req
    try {
        const newNote = new Notes({
            title,
            content,
            userId
        })
        const savedNote = await newNote.save();
        res.status(201).json({
            message: "Note created successfully",
            note: savedNote
        });
    } catch (err) {
        res.status(500).json({
            message: "Error creating note",
            error: err.message
        });
    }
});

exports.getAllNotes = (async (req, res) => {
    try {
        const notesData = await Notes.find({ userId: req.user.userId })

        if (notesData.length === 0) {
            return res.status(200).json({
                message: "no notes created.",
                notes: []
            });
        }
        return res.status(200).json({
            message: "notes found",
            notes: notesData
        });
    } catch (err) {
        return res.status(500).json({
            message: "Error fetching notes",
            error: err.message
        });
    }

});

exports.getNoteById = async (req, res) => {
    const { id } = req.params;
    const userId = req.user.userId;
    try {
        const note = await Notes.findOne({ _id: id, userId });
        if (!note) {
            return res.status(404).json({
                message: "Note not found or unauthorized"
            });
        }
        return res.status(200).json({
            message: "Note found",
            note
        });
    } catch (err) {
        return res.status(500).json({
            message: "Error fetching note",
            error: err.message
        });
    }
};

exports.updateNote = async (req, res) => {
    const { id } = req.params;
    const { title, content } = req.body;
    const userId = req.user.userId;

    try {
        const note = await Notes.findOne({ _id: id, userId });

        if (!note) {
            return res.status(404).json({
                message: "Note not found or unauthorized"
            });
        }

        note.title = title || note.title;
        note.content = content || note.content;

        const updatedNote = await note.save();

        return res.status(200).json({
            message: "Note updated successfully",
            note: updatedNote
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error updating note",
            error: err.message
        });
    }
};
exports.deleteNote = async (req, res) => {
    const { id } = req.params;
    const userId = req.user.userId;

    try {
        const deletedNote = await Notes.findOneAndDelete({
            _id: id,
            userId
        });

        if (!deletedNote) {
            return res.status(404).json({
                message: "Note not found or unauthorized"
            });
        }

        return res.status(200).json({
            message: "Note deleted successfully"
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error deleting note",
            error: err.message
        });
    }
};
