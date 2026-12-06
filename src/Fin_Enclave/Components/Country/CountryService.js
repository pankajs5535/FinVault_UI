import AxiosInstance from "../../Services/API/AxiosInstance";

const BASE_URL = "/api/Country";

const CountryService = {
  // 1. Get all countries
  getAll: () =>
    AxiosInstance.get(BASE_URL),

  // 2. Create country
  create: (countryData) =>
    AxiosInstance.post(BASE_URL, countryData),

  // 3. Update country
  update: (countryData) =>
    AxiosInstance.put(BASE_URL, countryData),

  // 4. Delete country - DeleteCountryDto in request body
  delete: (countryId) =>
    AxiosInstance.delete(BASE_URL, {
      data: { countryId },
    }),

  // 5. Get country by ID
  getById: (countryId) =>
    AxiosInstance.get(`${BASE_URL}/${countryId}`),

  // 6. Get country by name
  getByName: (name) =>
    AxiosInstance.get(`${BASE_URL}/name/${encodeURIComponent(name)}`),

  // 7. Get country by ISO Alpha-2 code
  getByIsoAlpha2Code: (code) =>
    AxiosInstance.get(`${BASE_URL}/iso-alpha2/${code}`),

  // 8. Get country by ISO Alpha-3 code
  getByIsoAlpha3Code: (code) =>
    AxiosInstance.get(`${BASE_URL}/iso-alpha3/${code}`),

  // 9. Get country by numeric code
  getByNumericCode: (code) =>
    AxiosInstance.get(`${BASE_URL}/numeric-code/${code}`),

  // 10. Get countries by phone code
  getByPhoneCode: (phoneCode) =>
    AxiosInstance.get(`${BASE_URL}/phone-code/${phoneCode}`),

  // 11. Get active countries
  getActive: () =>
    AxiosInstance.get(`${BASE_URL}/active`),

  // 12. Activate country
  activate: (countryId) =>
    AxiosInstance.patch(`${BASE_URL}/${countryId}/activate`),

  // 13. Deactivate country
  deactivate: (countryId) =>
    AxiosInstance.patch(`${BASE_URL}/${countryId}/deactivate`),

  // 14. Get countries with branches
  getWithBranches: () =>
    AxiosInstance.get(`${BASE_URL}/with-branches`),

  // 15. Get countries with currencies
  getWithCurrencies: () =>
    AxiosInstance.get(`${BASE_URL}/with-currencies`),

  // 16. Get countries with customers
  getWithCustomers: () =>
    AxiosInstance.get(`${BASE_URL}/with-customers`),

  // 17. Get country details
  getDetails: (countryId) =>
    AxiosInstance.get(`${BASE_URL}/${countryId}/details`),

  // 18. Search countries
  search: ({
    searchTerm = null,
    isActive = null,
    pageNumber = 1,
    pageSize = 10,
  } = {}) =>
    AxiosInstance.get(`${BASE_URL}/search`, {
      params: { searchTerm, isActive, pageNumber, pageSize },
    }),

  // 19. Get recently added countries
  getRecentlyAdded: (count = 10) =>
    AxiosInstance.get(`${BASE_URL}/recent`, {
      params: { count },
    }),

  // 20. Get country usage summary
  getUsageSummary: (countryId) =>
    AxiosInstance.get(`${BASE_URL}/${countryId}/usage-summary`),

  // 21. Check whether country is in use
  isInUse: (countryId) =>
    AxiosInstance.get(`${BASE_URL}/${countryId}/in-use`),

  // 22. Check ISO Alpha-2 code existence
  isIsoAlpha2CodeExists: (code) =>
    AxiosInstance.get(`${BASE_URL}/exists/iso-alpha2/${code}`),

  // 23. Check ISO Alpha-3 code existence
  isIsoAlpha3CodeExists: (code) =>
    AxiosInstance.get(`${BASE_URL}/exists/iso-alpha3/${code}`),

  // 24. Check numeric code existence
  isNumericCodeExists: (code) =>
    AxiosInstance.get(`${BASE_URL}/exists/numeric-code/${code}`),

  // 25. Check country name existence
  isCountryNameExists: (name) =>
    AxiosInstance.get(`${BASE_URL}/exists/name/${encodeURIComponent(name)}`),

  // 26. Check whether country can be deleted
  canBeDeleted: (countryId) =>
    AxiosInstance.get(`${BASE_URL}/${countryId}/can-delete`),
};

export default CountryService;