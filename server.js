const app = require("./app"); // [cite: 198]
const config = require("./app/config"); // [cite: 199]

const PORT = config.app.port; // [cite: 201]
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`); // [cite: 202, 204]
});