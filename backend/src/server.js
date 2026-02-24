import app from "./app.js";
import {sequelize} from "./config/database.js";
import "./models/index.js";

const port = 3000;

try {
    await sequelize.sync({ alter: true});
    console.log('Connection has been established successfully.');
} catch (error) {
    console.error('Unable to connect to the database:', error.message);
    console.log('Continuando sin sincronización de BD...');
}

app.get('/health', (req, res) => {
    res.json({ "status": "Okay"});
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});