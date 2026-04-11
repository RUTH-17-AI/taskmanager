require("dotenv").config();
const app = require("./app");
const connectDB = require("./db");
const cors = require('cors');

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
app.use(cors({
  origin: 'https://taskmanager281.netlify.app',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  credentials: true
}));