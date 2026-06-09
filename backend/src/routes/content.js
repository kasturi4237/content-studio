const express = require('express');
const router = express.Router();
const { generate, getHistory, getStats, updateContent, deleteContent } = require('../controllers/contentController');
const { protect } = require('../middleware/auth');
const { contentLimiter } = require('../middleware/rateLimiter');

router.use(protect);

router.post('/generate', contentLimiter, generate);
router.get('/history', getHistory);
router.get('/stats', getStats);
router.patch('/:id', updateContent);
router.delete('/:id', deleteContent);

module.exports = router;
