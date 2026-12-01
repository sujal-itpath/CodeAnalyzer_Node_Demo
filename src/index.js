const express = require('express');
const { CleanOrderService } = require('./services/cleanOrderService');
const { OrderManagementGodService } = require('./services/orderManagementGodService');
const { invoice_checkout_service } = require('./services/invoiceCheckoutService');

const app = express();
app.use(express.json());

const cleanOrderService = new CleanOrderService();
const godService = new OrderManagementGodService();
const invoiceService = new invoice_checkout_service();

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

app.post('/api/invoices/checkout', (req, res) => {
  return invoiceService.generate_invoice_receipt(req.body.invoiceId || 'INV-100', req.body, res);
});

const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Demo app listening on port ${PORT}`);
  });
}

module.exports = app;
