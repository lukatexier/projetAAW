require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json()); // pour parser le JSON des requêtes POST
const userRoutes = require('./routes/user');
const logoutRoutes = require('./routes/logout');



const spreadsheet = require('./routes/spreadsheetroute');

app.use('/api/spreadsheet', spreadsheet);

const authRouter = require('./routes/auth');
app.use('/', authRouter);


app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});


app.use('/user', userRoutes);
app.use('/auth', logoutRoutes);
