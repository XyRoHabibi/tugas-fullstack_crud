const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const db = require('../models');  // Mengimpor models
const SiswaRoute = require('../routes/Siswa');  // Mengimpor routes

app.use('/siswa', SiswaRoute);

db.sequelize.sync({ alter: true }).then(() => {
  app.listen(3001, () => {
    console.log('server berjalan pada port 3001');
  });
});
