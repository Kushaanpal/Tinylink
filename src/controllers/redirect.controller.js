import { Link } from "../models/Link.js";


export const redirectLink = async (req, res) => {
try {
const { code } = req.params;
const link = await Link.findOne({ code });
if (!link) return res.status(404).send("Not Found");


link.clicks += 1;
link.last_clicked = new Date();
await link.save();


// 302 redirect
return res.redirect(302, link.target_url);
} catch (err) {
console.error(err);
return res.status(500).send("Server error");
}
};