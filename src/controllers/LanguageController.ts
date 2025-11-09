import { Request, Response } from 'express';
import LanguageService from '../services/LanguageService';

class LanguageController {
  /**
   * @swagger
   * /api/languages:
   *   get:
   *     summary: Get all languages
   *     tags: [Languages]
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
   *         description: A list of languages
   *       500:
   *         description: Server error
   */
  async getAllLanguages(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit } = req.query;
      
      const languages = await LanguageService.getAllLanguages({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
      });
      
      res.status(200).json({
        status: 'success',
        data: languages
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
   * /api/languages/{id}:
   *   get:
   *     summary: Get language by ID
   *     tags: [Languages]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Language ID
   *     responses:
   *       200:
   *         description: Language details
   *       404:
   *         description: Language not found
   *       500:
   *         description: Server error
   */
  async getLanguageById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid language ID'
        });
        return;
      }
      
      const language = await LanguageService.getLanguageById(id);
      
      if (!language) {
        res.status(404).json({
          status: 'error',
          message: 'Language not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: language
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
   * /api/languages/default:
   *   get:
   *     summary: Get default language
   *     tags: [Languages]
   *     responses:
   *       200:
   *         description: Default language details
   *       404:
   *         description: Default language not found
   *       500:
   *         description: Server error
   */
  async getDefaultLanguage(req: Request, res: Response): Promise<void> {
    try {
      const language = await LanguageService.getDefaultLanguage();
      
      if (!language) {
        res.status(404).json({
          status: 'error',
          message: 'Default language not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: language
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
   * /api/languages/locale/{locale}:
   *   get:
   *     summary: Get language by locale
   *     tags: [Languages]
   *     parameters:
   *       - in: path
   *         name: locale
   *         required: true
   *         schema:
   *           type: string
   *         description: Language locale
   *     responses:
   *       200:
   *         description: Language details
   *       404:
   *         description: Language not found
   *       500:
   *         description: Server error
   */
  async getLanguageByLocale(req: Request, res: Response): Promise<void> {
    try {
      const locale = req.params.locale;
      
      if (!locale) {
        res.status(400).json({
          status: 'error',
          message: 'Language locale is required'
        });
        return;
      }
      
      const language = await LanguageService.getLanguageByLocale(locale);
      
      if (!language) {
        res.status(404).json({
          status: 'error',
          message: 'Language not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: language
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
   * /api/languages:
   *   post:
   *     summary: Create a new language
   *     tags: [Languages]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               lang_name:
   *                 type: string
   *                 required: true
   *               lang_locale:
   *                 type: string
   *                 required: true
   *               lang_code:
   *                 type: string
   *                 required: true
   *               lang_flag:
   *                 type: string
   *               lang_is_default:
   *                 type: integer
   *               lang_order:
   *                 type: integer
   *               lang_is_rtl:
   *                 type: integer
   *     responses:
   *       201:
   *         description: Created language
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async createLanguage(req: Request, res: Response): Promise<void> {
    try {
      const language = await LanguageService.createLanguage(req.body);
      
      res.status(201).json({
        status: 'success',
        data: language,
        message: 'Language created successfully'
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
   * /api/languages/{id}:
   *   put:
   *     summary: Update a language
   *     tags: [Languages]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Language ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               lang_name:
   *                 type: string
   *               lang_locale:
   *                 type: string
   *               lang_code:
   *                 type: string
   *               lang_flag:
   *                 type: string
   *               lang_is_default:
   *                 type: integer
   *               lang_order:
   *                 type: integer
   *               lang_is_rtl:
   *                 type: integer
   *     responses:
   *       200:
   *         description: Updated language
   *       400:
   *         description: Bad request
   *       404:
   *         description: Language not found
   *       500:
   *         description: Server error
   */
  async updateLanguage(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid language ID'
        });
        return;
      }
      
      const language = await LanguageService.updateLanguage(id, req.body);
      
      if (!language) {
        res.status(404).json({
          status: 'error',
          message: 'Language not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: language,
        message: 'Language updated successfully'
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
   * /api/languages/{id}:
   *   delete:
   *     summary: Delete a language
   *     tags: [Languages]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Language ID
   *     responses:
   *       200:
   *         description: Language deleted
   *       400:
   *         description: Bad request
   *       404:
   *         description: Language not found
   *       500:
   *         description: Server error
   */
  async deleteLanguage(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid language ID'
        });
        return;
      }
      
      const success = await LanguageService.deleteLanguage(id);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Language not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Language deleted successfully'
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
   * /api/languages/{id}/set-default:
   *   put:
   *     summary: Set language as default
   *     tags: [Languages]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Language ID
   *     responses:
   *       200:
   *         description: Default language updated
   *       400:
   *         description: Bad request
   *       404:
   *         description: Language not found
   *       500:
   *         description: Server error
   */
  async setDefaultLanguage(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid language ID'
        });
        return;
      }
      
      const language = await LanguageService.setDefaultLanguage(id);
      
      if (!language) {
        res.status(404).json({
          status: 'error',
          message: 'Language not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: language,
        message: 'Default language updated successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new LanguageController();