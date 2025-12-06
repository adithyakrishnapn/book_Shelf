import mongoose from "mongoose";

const bookSchema = mongoose.Schema(
    {
        coverImage: {
            type: String,
            required: true,
        },
        title: {
            type: String,
            required: true,
        },
        author: {
            type: String,
            required: true,
        },
        publishYear: {
            type: Number,
            required: true,
        },
    },
    {
        timestamps: true,
    }
)

export const book = mongoose.model("Book", bookSchema);