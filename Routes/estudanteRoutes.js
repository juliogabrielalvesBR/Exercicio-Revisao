const express = require('express');
const router = express.Router();
const Estudante = require('../src/models/Estudante');

router.get('/', async (req, res) => {
  const estudantes = await Estudante.findAll();
  res.render('listarEstudantes', { estudantes });
});


router.get('/estudantes/create', (req, res) => res.render('cadastrarEstudante'));

router.post('/estudantes', async (req, res) => {
  await Estudante.create(req.body);
  res.redirect('/');
});


router.get('/estudantes/:id/edit', async (req, res) => {
  const estudante = await Estudante.findByPk(req.params.id);
  if (!estudante) return res.redirect('/');
  res.render('editarEstudante', { estudante });
});


router.put('/estudantes/:id', async (req, res) => {
  await Estudante.update(req.body, { where: { id: req.params.id } });
  res.redirect('/');
});

router.delete('/estudantes/:id', async (req, res) => {
  await Estudante.destroy({ where: { id: req.params.id } });
  res.redirect('/');
});

module.exports = router;