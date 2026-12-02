import express from 'express';

import { join } from 'node:path';

import InvoiceRouter from './invoice.route.ts';

const app = express();

const PORT = Number(process.env.PORT);

app.get('/api/health', (_request, response) => {
  response.status(200).json({
    success: {
      status: 200,
      message: 'Server is running.'
    }
  });
});

app.use('/api/invoices', InvoiceRouter);

const distPath = join(import.meta.dirname, '..', 'web', 'dist');

app.use(express.static(distPath));

app.use((_request, response) => {
  response.status(404).json({
    error: {
      status: 404,
      message: 'Resource not found.'
    }
  });
});

app.listen(PORT);
