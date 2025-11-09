import { Request, Response } from 'express';
import CurrencyService from '../services/CurrencyService';

class CurrencyController {
  /**
   * @swagger
   * /api/currencies:
   *   get:
   *     summary: Get all currencies
   *     tags: [Currencies]
   *     parameters:
   *       - in: query
   *         name: page
   *         schema:
   *           type: integer
   *         description: Page number
   *       - in: query
   *         name: limit
   *         schema:
   *           type: integer
   *         description: Number of items per page
   *     responses:
   *       200:
   *         description: A list of currencies
   *       500:
   *         description: Server error
   */
  async getAllCurrencies(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit } = req.query;
      
      const currencies = await CurrencyService.getAllCurrencies({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined
      });
      
      res.status(200).json({
        status: 'success',
        data: currencies
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/currencies/default:
   *   get:
   *     summary: Get default currency
   *     tags: [Currencies]
   *     responses:
   *       200:
   *         description: Default currency
   *       404:
   *         description: Default currency not found
   *       500:
   *         description: Server error
   */
  async getDefaultCurrency(req: Request, res: Response): Promise<void> {
    try {
      const currency = await CurrencyService.getDefaultCurrency();
      
      if (!currency) {
        res.status(404).json({
          status: 'error',
          message: 'Default currency not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: currency
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/currencies/{id}:
   *   get:
   *     summary: Get currency by ID
   *     tags: [Currencies]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Currency ID
   *     responses:
   *       200:
   *         description: Currency details
   *       404:
   *         description: Currency not found
   *       500:
   *         description: Server error
   */
  async getCurrencyById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid currency ID'
        });
        return;
      }
      
      const currency = await CurrencyService.getCurrencyById(id);
      
      if (!currency) {
        res.status(404).json({
          status: 'error',
          message: 'Currency not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: currency
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/currencies:
   *   post:
   *     summary: Create a new currency
   *     tags: [Currencies]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               title:
   *                 type: string
   *                 required: true
   *               symbol:
   *                 type: string
   *                 required: true
   *               is_prefix_symbol:
   *                 type: integer
   *               decimals:
   *                 type: integer
   *               order:
   *                 type: integer
   *               is_default:
   *                 type: boolean
   *               exchange_rate:
   *                 type: number
   *     responses:
   *       201:
   *         description: Created currency
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async createCurrency(req: Request, res: Response): Promise<void> {
    try {
      const currency = await CurrencyService.createCurrency(req.body);
      
      res.status(201).json({
        status: 'success',
        data: currency,
        message: 'Currency created successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/currencies/{id}:
   *   put:
   *     summary: Update a currency
   *     tags: [Currencies]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Currency ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               title:
   *                 type: string
   *               symbol:
   *                 type: string
   *               is_prefix_symbol:
   *                 type: integer
   *               decimals:
   *                 type: integer
   *               order:
   *                 type: integer
   *               is_default:
   *                 type: boolean
   *               exchange_rate:
   *                 type: number
   *     responses:
   *       200:
   *         description: Updated currency
   *       400:
   *         description: Bad request
   *       404:
   *         description: Currency not found
   *       500:
   *         description: Server error
   */
  async updateCurrency(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid currency ID'
        });
        return;
      }
      
      const currency = await CurrencyService.updateCurrency(id, req.body);
      
      if (!currency) {
        res.status(404).json({
          status: 'error',
          message: 'Currency not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: currency,
        message: 'Currency updated successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/currencies/{id}:
   *   delete:
   *     summary: Delete a currency
   *     tags: [Currencies]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Currency ID
   *     responses:
   *       200:
   *         description: Currency deleted
   *       400:
   *         description: Bad request
   *       404:
   *         description: Currency not found
   *       500:
   *         description: Server error
   */
  async deleteCurrency(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid currency ID'
        });
        return;
      }
      
      const success = await CurrencyService.deleteCurrency(id);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Currency not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Currency deleted successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/currencies/{id}/set-default:
   *   put:
   *     summary: Set currency as default
   *     tags: [Currencies]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Currency ID
   *     responses:
   *       200:
   *         description: Default currency updated
   *       400:
   *         description: Bad request
   *       404:
   *         description: Currency not found
   *       500:
   *         description: Server error
   */
  async setDefaultCurrency(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid currency ID'
        });
        return;
      }
      
      const currency = await CurrencyService.setDefaultCurrency(id);
      
      if (!currency) {
        res.status(404).json({
          status: 'error',
          message: 'Currency not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: currency,
        message: 'Default currency updated successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/currencies/exchange-rates:
   *   put:
   *     summary: Update exchange rates for all currencies
   *     tags: [Currencies]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               rates:
   *                 type: object
   *                 description: Object with currency ID as key and exchange rate as value
   *     responses:
   *       200:
   *         description: Exchange rates updated
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async updateExchangeRates(req: Request, res: Response): Promise<void> {
    try {
      const { rates } = req.body;
      
      if (!rates || typeof rates !== 'object') {
        res.status(400).json({
          status: 'error',
          message: 'Exchange rates object is required'
        });
        return;
      }
      
      const result = await CurrencyService.updateExchangeRates(rates);
      
      res.status(200).json({
        status: 'success',
        data: result,
        message: 'Exchange rates updated successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new CurrencyController();