const express = require('express');
const { CleanOrderService } = require('./services/cleanOrderService');
const { OrderManagementGodService } = require('./services/orderManagementGodService');

const app = express();
app.use(express.json());

const cleanOrderService = new CleanOrderService();
const godService = new OrderManagementGodService();

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP', timestamp: new Date().toISOString() });
});

app.post('/api/orders/clean', (req, res) => {
  try {
    const result = cleanOrderService.processOrder(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/orders/god-service', async (req, res) => {
  try {
    const result = await godService.executeEntireOrderLifecycle(req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Demo app listening on port ${PORT}`);
  });
}

module.exports = app;
