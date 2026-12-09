
import AxiosInstance from "../../Services/API/AxiosInstance";

const BASE_URL = "/api/Branch";

const BranchService = {
    // 1. Get all branches
    getAll: () =>
        AxiosInstance.get(BASE_URL),

    // 2. Create branch
    create: (branchData) =>
        AxiosInstance.post(BASE_URL, branchData),

    // 3. Update branch
    update: (branchData) =>
        AxiosInstance.put(BASE_URL, branchData),

    // 4. Delete branch
    delete: (branchId) =>
        AxiosInstance.delete(BASE_URL, {
            data: { branchId },
        }),

    // 5. Get branch by ID
    getById: (branchId) =>
        AxiosInstance.get(`${BASE_URL}/${branchId}`),

    // 6. Get branch by branch code
    getByBranchCode: (branchCode) =>
        AxiosInstance.get(`${BASE_URL}/code/${encodeURIComponent(branchCode)}`),

    // 7. Get branch by IFSC code
    getByIfscCode: (ifscCode) =>
        AxiosInstance.get(`${BASE_URL}/ifsc/${encodeURIComponent(ifscCode)}`),

    // 8. Get branch by MICR code
    getByMicrCode: (micrCode) =>
        AxiosInstance.get(`${BASE_URL}/micr/${encodeURIComponent(micrCode)}`),

    // 9. Get branch by name
    getByBranchName: (branchName) =>
        AxiosInstance.get(`${BASE_URL}/name/${encodeURIComponent(branchName)}`),

    // 10. Get branch details
    getDetails: (branchId) =>
        AxiosInstance.get(`${BASE_URL}/${branchId}/details`),

    // 11. Get active branches
    getActive: () =>
        AxiosInstance.get(`${BASE_URL}/active`),

    // 12. Get branches by country ID
    getByCountryId: (countryId) =>
        AxiosInstance.get(`${BASE_URL}/country/${countryId}`),

    // 13. Get branches by state and city
    getByLocation: (state, city) =>
        AxiosInstance.get(`${BASE_URL}/location`, {
            params: { state, city },
        }),

    // 14. Get branches by type
    getByType: (branchType) =>
        AxiosInstance.get(`${BASE_URL}/type/${encodeURIComponent(branchType)}`),

    // 15. Get recently opened branches
    getRecentlyOpened: (count = 10) =>
        AxiosInstance.get(`${BASE_URL}/recently-opened`, {
            params: { count },
        }),

    // 16. Activate branch
    activate: (branchId) =>
        AxiosInstance.patch(`${BASE_URL}/${branchId}/activate`),

    // 17. Deactivate branch
    deactivate: (branchId) =>
        AxiosInstance.patch(`${BASE_URL}/${branchId}/deactivate`),

    // 18. Close branch
    close: (branchId, closedOn) =>
        AxiosInstance.patch(`${BASE_URL}/${branchId}/close`, null, {
            params: { closedOn },
        }),

    // 19. Get child branches
    getChildBranches: (parentBranchId) =>
        AxiosInstance.get(`${BASE_URL}/${parentBranchId}/children`),

    // 20. Get root branches
    getRootBranches: () =>
        AxiosInstance.get(`${BASE_URL}/roots`),

    // 21. Get branches by manager employee ID
    getByManagerId: (managerEmployeeId) =>
        AxiosInstance.get(`${BASE_URL}/manager/${managerEmployeeId}`),

    // 22. Get branch hierarchy
    getHierarchy: (branchId) =>
        AxiosInstance.get(`${BASE_URL}/${branchId}/hierarchy`),

    // 23. Assign branch manager
    assignManager: (branchId, managerEmployeeId) =>
        AxiosInstance.put(`${BASE_URL}/${branchId}/manager/${managerEmployeeId}`),

    // 24. Remove branch manager
    removeManager: (branchId) =>
        AxiosInstance.delete(`${BASE_URL}/${branchId}/manager`),

    // 25. Change parent branch
    changeParentBranch: (branchId, parentBranchId = null) =>
        AxiosInstance.put(`${BASE_URL}/${branchId}/parent`, null, {
            params: { parentBranchId },
        }),

    // 26. Get branches with employees
    getWithEmployees: () =>
        AxiosInstance.get(`${BASE_URL}/with-employees`),

    // 27. Get branches with accounts
    getWithAccounts: () =>
        AxiosInstance.get(`${BASE_URL}/with-accounts`),

    // 28. Get branches with loans
    getWithLoans: () =>
        AxiosInstance.get(`${BASE_URL}/with-loans`),

    // 29. Search branches with filters and pagination
    search: ({
        searchTerm = null,
        countryId = null,
        state = null,
        city = null,
        branchType = null,
        isActive = null,
        pageNumber = 1,
        pageSize = 10,
    } = {}) =>
        AxiosInstance.get(`${BASE_URL}/search`, {
            params: {
                searchTerm,
                countryId,
                state,
                city,
                branchType,
                isActive,
                pageNumber,
                pageSize,
            },
        }),

    // 30. Check branch code existence
    isBranchCodeExists: (branchCode) =>
        AxiosInstance.get(`${BASE_URL}/exists/code/${encodeURIComponent(branchCode)}`),

    // 31. Check IFSC code existence
    isIfscCodeExists: (ifscCode) =>
        AxiosInstance.get(`${BASE_URL}/exists/ifsc/${encodeURIComponent(ifscCode)}`),

    // 32. Check MICR code existence
    isMicrCodeExists: (micrCode) =>
        AxiosInstance.get(`${BASE_URL}/exists/micr/${encodeURIComponent(micrCode)}`),

    // 33. Check whether branch is in use
    isInUse: (branchId) =>
        AxiosInstance.get(`${BASE_URL}/${branchId}/in-use`),

    // 34. Check whether branch can be deleted
    canBeDeleted: (branchId) =>
        AxiosInstance.get(`${BASE_URL}/${branchId}/can-delete`),
};

export default BranchService;




 

const cranch = {
    // 1. Get all branches
    getAll: () =>
        AxiosInstance.get(BASE_URL),

    // 2. Create branch
    create: (branchData) =>
        AxiosInstance.post(BASE_URL, branchData),

    // 3. Update branch
    update: (branchData) =>
        AxiosInstance.put(BASE_URL, branchData),

    // 4. Delete branch
    delete: (branchId) =>
        AxiosInstance.delete(BASE_URL, {
            data: { branchId },
        }),

    // 5. Get branch by ID
    getById: (branchId) =>
        AxiosInstance.get(`${BASE_URL}/${branchId}`),

    // 6. Get branch by branch code
    getByBranchCode: (branchCode) =>
        AxiosInstance.get(`${BASE_URL}/code/${encodeURIComponent(branchCode)}`),

    // 7. Get branch by IFSC code
    getByIfscCode: (ifscCode) =>
        AxiosInstance.get(`${BASE_URL}/ifsc/${encodeURIComponent(ifscCode)}`),

    // 8. Get branch by MICR code
    getByMicrCode: (micrCode) =>
        AxiosInstance.get(`${BASE_URL}/micr/${encodeURIComponent(micrCode)}`),

    // 9. Get branch by name
    getByBranchName: (branchName) =>
        AxiosInstance.get(`${BASE_URL}/name/${encodeURIComponent(branchName)}`),

    // 10. Get branch details
    getDetails: (branchId) =>
        AxiosInstance.get(`${BASE_URL}/${branchId}/details`),

    // 11. Get active branches
    getActive: () =>
        AxiosInstance.get(`${BASE_URL}/active`),

    // 12. Get branches by country ID
    getByCountryId: (countryId) =>
        AxiosInstance.get(`${BASE_URL}/country/${countryId}`),

    // 13. Get branches by state and city
    getByLocation: (state, city) =>
        AxiosInstance.get(`${BASE_URL}/location`, {
            params: { state, city },
        }),

    // 14. Get branches by type
    getByType: (branchType) =>
        AxiosInstance.get(`${BASE_URL}/type/${encodeURIComponent(branchType)}`),

    // 15. Get recently opened branches
    getRecentlyOpened: (count = 10) =>
        AxiosInstance.get(`${BASE_URL}/recently-opened`, {
            params: { count },
        }),

    // 16. Activate branch
    activate: (branchId) =>
        AxiosInstance.patch(`${BASE_URL}/${branchId}/activate`),

    // 17. Deactivate branch
    deactivate: (branchId) =>
        AxiosInstance.patch(`${BASE_URL}/${branchId}/deactivate`),

    // 18. Close branch
    close: (branchId, closedOn) =>
        AxiosInstance.patch(`${BASE_URL}/${branchId}/close`, null, {
            params: { closedOn },
        }),

    // 19. Get child branches
    getChildBranches: (parentBranchId) =>
        AxiosInstance.get(`${BASE_URL}/${parentBranchId}/children`),

    // 20. Get root branches
    getRootBranches: () =>
        AxiosInstance.get(`${BASE_URL}/roots`),

    // 21. Get branches by manager employee ID
    getByManagerId: (managerEmployeeId) =>
        AxiosInstance.get(`${BASE_URL}/manager/${managerEmployeeId}`),

    // 22. Get branch hierarchy
    getHierarchy: (branchId) =>
        AxiosInstance.get(`${BASE_URL}/${branchId}/hierarchy`),

    // 23. Assign branch manager
    assignManager: (branchId, managerEmployeeId) =>
        AxiosInstance.put(`${BASE_URL}/${branchId}/manager/${managerEmployeeId}`),

    // 24. Remove branch manager
    removeManager: (branchId) =>
        AxiosInstance.delete(`${BASE_URL}/${branchId}/manager`),

    // 25. Change parent branch
    changeParentBranch: (branchId, parentBranchId = null) =>
        AxiosInstance.put(`${BASE_URL}/${branchId}/parent`, null, {
            params: { parentBranchId },
        }),

    // 26. Get branches with employees
    getWithEmployees: () =>
        AxiosInstance.get(`${BASE_URL}/with-employees`),

    // 27. Get branches with accounts
    getWithAccounts: () =>
        AxiosInstance.get(`${BASE_URL}/with-accounts`),

    // 28. Get branches with loans
    getWithLoans: () =>
        AxiosInstance.get(`${BASE_URL}/with-loans`),

    // 29. Search branches with filters and pagination
    search: ({
        searchTerm = null,
        countryId = null,
        state = null,
        city = null,
        branchType = null,
        isActive = null,
        pageNumber = 1,
        pageSize = 10,
    } = {}) =>
        AxiosInstance.get(`${BASE_URL}/search`, {
            params: {
                searchTerm,
                countryId,
                state,
                city,
                branchType,
                isActive,
                pageNumber,
                pageSize,
            },
        }),

    // 30. Check branch code existence
    isBranchCodeExists: (branchCode) =>
        AxiosInstance.get(`${BASE_URL}/exists/code/${encodeURIComponent(branchCode)}`),

    // 31. Check IFSC code existence
    isIfscCodeExists: (ifscCode) =>
        AxiosInstance.get(`${BASE_URL}/exists/ifsc/${encodeURIComponent(ifscCode)}`),

    // 32. Check MICR code existence
    isMicrCodeExists: (micrCode) =>
        AxiosInstance.get(`${BASE_URL}/exists/micr/${encodeURIComponent(micrCode)}`),

    // 33. Check whether branch is in use
    isInUse: (branchId) =>
        AxiosInstance.get(`${BASE_URL}/${branchId}/in-use`),

    // 34. Check whether branch can be deleted
    canBeDeleted: (branchId) =>
        AxiosInstance.get(`${BASE_URL}/${branchId}/can-delete`),
};

 
