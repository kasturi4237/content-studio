const express = require('express');
const router = express.Router();
const { generate, getHistory, getCampaign, deleteCampaign } = require('../controllers/campaignController');
const { protect } = require('../middleware/auth');
const { campaignLimiter } = require('../middleware/rateLimiter');

router.use(protect);

router.post('/generate', campaignLimiter, generate);
router.get('/history', getHistory);
router.get('/:id', getCampaign);
router.delete('/:id', deleteCampaign);

module.exports = router;
