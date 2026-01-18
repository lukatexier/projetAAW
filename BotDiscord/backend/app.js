require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require("cookie-parser");

const app = express();

//CORS configuré pour accepter les cookies
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(cookieParser());
app.use(express.json());

// Routes
const userRoutes = require('./routes/user');
const logoutRoutes = require('./routes/logout');
const spreadsheet = require('./routes/spreadsheetRoute');
const authRouter = require('./routes/auth');
const adminRoutes = require('./routes/admin');

// Utilisation des routes
app.use('/api/admin', adminRoutes);
app.use('/api/user', userRoutes);
app.use('/auth', logoutRoutes);
app.use('/api/spreadsheet', spreadsheet);
app.use('/', authRouter);

// Démarrage du serveur
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
