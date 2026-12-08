
import AxiosInstance from "../../Services/API/AxiosInstance";

const BASE_URL = "/api/Currency";

const CurrencyService = {
    // 1. Get all currencies
    getAll: () =>
        AxiosInstance.get(BASE_URL),

    // 2. Create currency
    create: (currencyData) =>
        AxiosInstance.post(BASE_URL, currencyData),

    // 3. Update currency
    update: (currencyData) =>
        AxiosInstance.put(BASE_URL, currencyData),

    // 4. Delete currency - DeleteCurrencyDto in request body
    delete: (currencyId) =>
        AxiosInstance.delete(BASE_URL, {
            data: { currencyId },
        }),

    // 5. Get currency by ID
    getById: (currencyId) =>
        AxiosInstance.get(`${BASE_URL}/${currencyId}`),

    // 6. Get currency by currency code
    getByCurrencyCode: (currencyCode) =>
        AxiosInstance.get(`${BASE_URL}/code/${encodeURIComponent(currencyCode)}`),

    // 7. Get currency by numeric code
    getByNumericCode: (numericCode) =>
        AxiosInstance.get(`${BASE_URL}/numeric-code/${encodeURIComponent(numericCode)}`),

    // 8. Get currency by name
    getByName: (name) =>
        AxiosInstance.get(`${BASE_URL}/name/${encodeURIComponent(name)}`),

    // 9. Get currencies by symbol
    getBySymbol: (symbol) =>
        AxiosInstance.get(`${BASE_URL}/symbol/${encodeURIComponent(symbol)}`),

    // 10. Get base currency
    getBaseCurrency: () =>
        AxiosInstance.get(`${BASE_URL}/base`),

    // 11. Get active currencies
    getActive: () =>
        AxiosInstance.get(`${BASE_URL}/active`),

    // 12. Get currencies by country ID
    getByCountryId: (countryId) =>
        AxiosInstance.get(`${BASE_URL}/country/${countryId}`),

    // 13. Get currency details
    getDetails: (currencyId) =>
        AxiosInstance.get(`${BASE_URL}/${currencyId}/details`),

    // 14. Get currencies used by accounts
    getUsedByAccounts: () =>
        AxiosInstance.get(`${BASE_URL}/used-by-accounts`),

    // 15. Get currencies used by transactions
    getUsedByTransactions: () =>
        AxiosInstance.get(`${BASE_URL}/used-by-transactions`),

    // 16. Search currencies with pagination
    // 16. Search currencies with pagination and filters
    search: ({
        searchTerm = null,
        isActive = null,
        countryId = null,
        symbol = null,
        pageNumber = 1,
        pageSize = 10,
    } = {}) =>
        AxiosInstance.get(`${BASE_URL}/search`, {
            params: {
                searchTerm,
                isActive,
                countryId,
                symbol,
                pageNumber,
                pageSize,
            },
        }),

    // 17. Get recently added currencies
    getRecentlyAdded: (count = 10) =>
        AxiosInstance.get(`${BASE_URL}/recent`, {
            params: { count },
        }),

    // 18. Check currency code existence
    isCurrencyCodeExists: (currencyCode) =>
        AxiosInstance.get(`${BASE_URL}/exists/code/${encodeURIComponent(currencyCode)}`),

    // 19. Check numeric code existence
    isNumericCodeExists: (numericCode) =>
        AxiosInstance.get(`${BASE_URL}/exists/numeric-code/${encodeURIComponent(numericCode)}`),

    // 20. Check currency name existence
    isCurrencyNameExists: (name) =>
        AxiosInstance.get(`${BASE_URL}/exists/name/${encodeURIComponent(name)}`),

    // 21. Check whether currency is in use
    isInUse: (currencyId) =>
        AxiosInstance.get(`${BASE_URL}/${currencyId}/in-use`),

    // 22. Check whether currency can be deleted
    canBeDeleted: (currencyId) =>
        AxiosInstance.get(`${BASE_URL}/${currencyId}/can-delete`),
};

export default CurrencyService;
