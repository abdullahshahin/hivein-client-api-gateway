import { Currency } from '../models';
import { CurrencyAttributes, CurrencyCreationAttributes } from '../models/Currency';
import { CurrencyResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';

class CurrencyService {
  /**
   * Get all currencies with optional filtering
   */
  async getAllCurrencies(options?: QueryOptions): Promise<CurrencyResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const currencies = await Currency.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: [
        'id', 'title', 'symbol', 'is_prefix_symbol', 'decimals', 'order', 'is_default', 'exchange_rate'
      ],
      order: [['order', 'ASC'], ['title', 'ASC']]
    });

    return currencies.map(currency => currency.get({ plain: true }));
  }

  /**
   * Get currency by ID
   */
  async getCurrencyById(id: number): Promise<CurrencyResponse | null> {
    const currency = await Currency.findByPk(id, {
      attributes: [
        'id', 'title', 'symbol', 'is_prefix_symbol', 'decimals', 'order', 'is_default', 'exchange_rate'
      ]
    });

    if (!currency) return null;
    
    return currency.get({ plain: true });
  }

  /**
   * Get default currency
   */
  async getDefaultCurrency(): Promise<CurrencyResponse | null> {
    const currency = await Currency.findOne({
      where: { is_default: true },
      attributes: [
        'id', 'title', 'symbol', 'is_prefix_symbol', 'decimals', 'order', 'is_default', 'exchange_rate'
      ]
    });

    if (!currency) return null;
    
    return currency.get({ plain: true });
  }

  /**
   * Create a new currency
   */
  async createCurrency(data: CurrencyCreationAttributes): Promise<CurrencyResponse> {
    // Check if currency title or symbol already exists
    const existingCurrency = await Currency.findOne({
      where: {
        [Op.or]: [
          { title: data.title },
          { symbol: data.symbol }
        ]
      }
    });
    
    if (existingCurrency) {
      throw new Error('Currency with this title or symbol already exists');
    }
    
    // If this is the first currency or is_default is true, make it default
    const currencyCount = await Currency.count();
    if (currencyCount === 0 || data.is_default) {
      // If setting as default, remove default from other currencies
      if (data.is_default) {
        await Currency.update({ is_default: false }, { where: { is_default: true } });
      }
      data.is_default = true;
    }
    
    const currency = await Currency.create(data);
    
    const result = currency.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Update an existing currency
   */
  async updateCurrency(id: number, data: Partial<CurrencyAttributes>): Promise<CurrencyResponse | null> {
    const currency = await Currency.findByPk(id);
    
    if (!currency) return null;
    
    // If title or symbol is being changed, check for uniqueness
    if (data.title || data.symbol) {
      const existingCurrency = await Currency.findOne({
        where: {
          [Op.and]: [
            { id: { [Op.ne]: id } },
            {
              [Op.or]: [
                ...(data.title ? [{ title: data.title }] : []),
                ...(data.symbol ? [{ symbol: data.symbol }] : [])
              ]
            }
          ]
        }
      });
      
      if (existingCurrency) {
        throw new Error('Currency with this title or symbol already exists');
      }
    }
    
    // If setting as default, remove default from other currencies
    if (data.is_default === true) {
      await Currency.update({ is_default: false }, { where: { is_default: true } });
    }
    
    await currency.update(data);
    
    const result = currency.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Delete a currency
   */
  async deleteCurrency(id: number): Promise<boolean> {
    const currency = await Currency.findByPk(id);
    
    if (!currency) return false;
    
    // Don't allow deleting the default currency if it's the only one
    const currencyCount = await Currency.count();
    if (currency.is_default && currencyCount === 1) {
      throw new Error('Cannot delete the only currency');
    }
    
    // If deleting the default currency, set another one as default
    if (currency.is_default) {
      const nextCurrency = await Currency.findOne({
        where: { 
          id: { [Op.ne]: id }
        },
        order: [['order', 'ASC'], ['id', 'ASC']]
      });
      
      if (nextCurrency) {
        await nextCurrency.update({ is_default: true });
      }
    }
    
    await currency.destroy();
    
    return true;
  }

  /**
   * Set currency as default
   */
  async setDefaultCurrency(id: number): Promise<CurrencyResponse | null> {
    const currency = await Currency.findByPk(id);
    
    if (!currency) return null;
    
    // Remove default from all currencies first
    await Currency.update({ is_default: false }, { where: { is_default: true } });
    
    // Set this currency as default
    await currency.update({ is_default: true });
    
    const result = currency.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Update exchange rates for multiple currencies
   */
  async updateExchangeRates(rates: Record<string, number>): Promise<CurrencyResponse[]> {
    const updatedCurrencies: CurrencyResponse[] = [];
    
    for (const [currencyId, rate] of Object.entries(rates)) {
      const id = parseInt(currencyId);
      if (isNaN(id) || rate <= 0) continue;
      
      const currency = await Currency.findByPk(id);
      if (currency) {
        await currency.update({ exchange_rate: rate });
        
        const result = currency.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        
        updatedCurrencies.push(result);
      }
    }
    
    return updatedCurrencies;
  }

  /**
   * Format currency amount
   */
  formatCurrencyAmount(amount: number, currency: CurrencyResponse): string {
    const decimals = currency.decimals || 0;
    const formattedAmount = amount.toFixed(decimals);
    
    if (currency.is_prefix_symbol) {
      return `${currency.symbol}${formattedAmount}`;
    } else {
      return `${formattedAmount}${currency.symbol}`;
    }
  }

  /**
   * Convert amount between currencies
   */
  convertCurrency(amount: number, fromCurrency: CurrencyResponse, toCurrency: CurrencyResponse): number {
    // Convert to base currency first (using exchange rate)
    const baseAmount = amount / fromCurrency.exchange_rate;
    
    // Convert from base currency to target currency
    const convertedAmount = baseAmount * toCurrency.exchange_rate;
    
    return convertedAmount;
  }
}

export default new CurrencyService();