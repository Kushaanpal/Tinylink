export const isValidUrl = (s) => {
try {
// allow http and https only
const url = new URL(s);
return url.protocol === "http:" || url.protocol === "https:";
} catch (e) {
return false;
}
};