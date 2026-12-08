// Currency API calls

import CurrencyService from "./CurrencyService";

const CurrencyApi = {
  // CRUD and identification
  getAll: () => CurrencyService.getAll(),
  getById: (currencyId) => CurrencyService.getById(currencyId),
  getByCurrencyCode: (currencyCode) =>
    CurrencyService.getByCurrencyCode(currencyCode),
  getByNumericCode: (numericCode) =>
    CurrencyService.getByNumericCode(numericCode),
  getByName: (name) => CurrencyService.getByName(name),

  create: (currencyData) => CurrencyService.create(currencyData),
  update: (currencyData) => CurrencyService.update(currencyData),
  delete: (currencyId) => CurrencyService.delete(currencyId),

  // Currency symbol and status
  getBySymbol: (symbol) => CurrencyService.getBySymbol(symbol),
  getBaseCurrency: () => CurrencyService.getBaseCurrency(),
  getActive: () => CurrencyService.getActive(),

  // Country relationship
  getByCountryId: (countryId) =>
    CurrencyService.getByCountryId(countryId),
  getDetails: (currencyId) => CurrencyService.getDetails(currencyId),

  // Account and transaction relationships
  getUsedByAccounts: () => CurrencyService.getUsedByAccounts(),
  getUsedByTransactions: () => CurrencyService.getUsedByTransactions(),

  // Search and administration
  search: (params) => CurrencyService.search(params),
  getRecentlyAdded: (count) => CurrencyService.getRecentlyAdded(count),

  // Validation and usage
  isCurrencyCodeExists: (currencyCode) =>
    CurrencyService.isCurrencyCodeExists(currencyCode),

  isNumericCodeExists: (numericCode) =>
    CurrencyService.isNumericCodeExists(numericCode),

  isCurrencyNameExists: (name) =>
    CurrencyService.isCurrencyNameExists(name),

  isInUse: (currencyId) => CurrencyService.isInUse(currencyId),

  canBeDeleted: (currencyId) =>
    CurrencyService.canBeDeleted(currencyId),
};

export default CurrencyApi;
