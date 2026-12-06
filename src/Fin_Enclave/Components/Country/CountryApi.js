// Country API calls
import CountryService from "./CountryService";

const CountryApi = {
  // CRUD and identification
  getAll: () => CountryService.getAll(),
  getById: (countryId) => CountryService.getById(countryId),
  getByName: (name) => CountryService.getByName(name),
  getByIsoAlpha2: (code) => CountryService.getByIsoAlpha2(code),
  getByIsoAlpha3: (code) => CountryService.getByIsoAlpha3(code),
  getByNumericCode: (code) => CountryService.getByNumericCode(code),

  create: (countryData) => CountryService.create(countryData),
  update: (countryData) => CountryService.update(countryData),
  delete: (deleteRequest) => CountryService.delete(deleteRequest),

  // Phone code and status
  getByPhoneCode: (phoneCode) =>
    CountryService.getByPhoneCode(phoneCode),

  getActive: () => CountryService.getActive(),
  activate: (countryId) => CountryService.activate(countryId),
  deactivate: (countryId) => CountryService.deactivate(countryId),

  // Relationships
  getWithBranches: () => CountryService.getWithBranches(),
  getWithCurrencies: () => CountryService.getWithCurrencies(),
  getWithCustomers: () => CountryService.getWithCustomers(),
  getDetails: (countryId) => CountryService.getDetails(countryId),

  // Search and administration
  search: (params) => CountryService.search(params),
  getRecentlyAdded: (count) => CountryService.getRecentlyAdded(count),

  // Usage and validation
  getUsageSummary: (countryId) =>
    CountryService.getUsageSummary(countryId),

  isInUse: (countryId) => CountryService.isInUse(countryId),

  isIsoAlpha2Exists: (code) =>
    CountryService.isIsoAlpha2Exists(code),

  isIsoAlpha3Exists: (code) =>
    CountryService.isIsoAlpha3Exists(code),

  isNumericCodeExists: (code) =>
    CountryService.isNumericCodeExists(code),

  isNameExists: (name) => CountryService.isNameExists(name),

  canBeDeleted: (countryId) =>
    CountryService.canBeDeleted(countryId),
};

export default CountryApi;