import mongoose from "mongoose";


const linkSchema = new mongoose.Schema({
code: {
type: String,
required: true,
unique: true,
match: /^[A-Za-z0-9]{6,8}$/
},
target_url: {
type: String,
required: true
},
clicks: {
type: Number,
default: 0
},
last_clicked: {
type: Date,
default: null
}
}, { timestamps: true });


export const Link = mongoose.model("Link", linkSchema);