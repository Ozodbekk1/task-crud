const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');

const notes = [];
let nextId = 1;


router.post(
  '/',
  [check('title', 'Title is required').notEmpty()],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, content } = req.body;
    const now = new Date().toISOString();

    const note = {
      id: nextId++,
      title: title.trim(),
      content: (content || '').trim(),
      createdAt: now,
      updatedAt: now,
    };

    notes.push(note);
    console.log('[CREATE]', note);
    return res.status(201).json(note);
  }
);


router.get('/', (req, res) => {
  console.log('[READ ALL] total:', notes.length);
  return res.status(200).json(notes);
});


router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const note = notes.find((n) => n.id === id);

  if (!note) {
    console.log('[READ] not found id:', id);
    return res.status(404).json({ msg: 'Note not found' });
  }

  console.log('[READ]', note);
  return res.status(200).json(note);
});


router.put(
  '/:id',
  [check('title', 'Title must be a non-empty string').optional().notEmpty()],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const id = parseInt(req.params.id, 10);
    const index = notes.findIndex((n) => n.id === id);

    if (index === -1) {
      console.log('[UPDATE] not found id:', id);
      return res.status(404).json({ msg: 'Note not found' });
    }

    const { title, content } = req.body;
    const existing = notes[index];

    const updated = {
      ...existing,
      title: title !== undefined ? title.trim() : existing.title,
      content: content !== undefined ? content.trim() : existing.content,
      updatedAt: new Date().toISOString(),
    };

    notes[index] = updated;
    console.log('[UPDATE]', updated);
    return res.status(200).json(updated);
  }
);


router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = notes.findIndex((n) => n.id === id);

  if (index === -1) {
    console.log('[DELETE] not found id:', id);
    return res.status(404).json({ msg: 'Note not found' });
  }

  const [deleted] = notes.splice(index, 1);
  console.log('[DELETE]', deleted);
  return res.status(200).json({ msg: 'Note deleted', note: deleted });
});

module.exports = router;
