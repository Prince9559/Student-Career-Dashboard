const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    studentName: {
        type: String,
        required: [true, "Student name is required"],
        trim: true
    },

    class: {
        type: String,
        required: [true, "Class is required"],
        enum: ["XI", "XII"]
    },

    stream: {
        type: String,
        required: [true, "Stream is required"],
        enum: [
            "Science PCM",
            "Science PCB",
            "Commerce",
            "Arts/Humanities"
        ]
    },

    interests: {
        type: [String],
        required: true,
        validate: {
            validator: function (value) {
                return value.length > 0 &&
                    value.every(item => item.trim().length > 0);
            },
            message: "At least one valid interest is required"
        }
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Student", studentSchema);