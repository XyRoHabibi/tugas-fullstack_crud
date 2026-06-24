const express = require('express');
const router = express.Router();
const { Siswa } = require('../models');

router.post('/', async (req, res) => {
  try {
    const data = req.body;
    const siswa = await Siswa.create(data);
    res.json(siswa);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const data = await Siswa.findAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const data = await Siswa.findByPk(id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const update = await Siswa.update(req.body, {
      where: { id }
    });
    res.json(update);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await Siswa.destroy({ where: { id: id } });
    res.json('berhasil dihapus');
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
