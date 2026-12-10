
import BranchService from "./BranchService";

const BranchApi = {
    // CRUD and identification
    getAll: () => BranchService.getAll(),
    getById: (branchId) => BranchService.getById(branchId),
    getByBranchCode: (branchCode) => BranchService.getByBranchCode(branchCode),
    getByIfscCode: (ifscCode) => BranchService.getByIfscCode(ifscCode),
    getByMicrCode: (micrCode) => BranchService.getByMicrCode(micrCode),
    getByBranchName: (branchName) => BranchService.getByBranchName(branchName),
    getDetails: (branchId) => BranchService.getDetails(branchId),
    create: (branchData) => BranchService.create(branchData),
    update: (branchData) => BranchService.update(branchData),
    delete: (branchId) => BranchService.delete(branchId),

    // Branch status and location
    getActive: () => BranchService.getActive(),
    getByCountryId: (countryId) => BranchService.getByCountryId(countryId),
    getByLocation: (state, city) => BranchService.getByLocation(state, city),
    getByType: (branchType) => BranchService.getByType(branchType),
    getRecentlyOpened: (count) => BranchService.getRecentlyOpened(count),
    activate: (branchId) => BranchService.activate(branchId),
    deactivate: (branchId) => BranchService.deactivate(branchId),
    close: (branchId, closedOn) => BranchService.close(branchId, closedOn),

    // Branch hierarchy and management
    getChildBranches: (parentBranchId) => BranchService.getChildBranches(parentBranchId),
    getRootBranches: () => BranchService.getRootBranches(),
    getByManagerId: (managerEmployeeId) => BranchService.getByManagerId(managerEmployeeId),
    getHierarchy: (branchId) => BranchService.getHierarchy(branchId),
    assignManager: (branchId, managerEmployeeId) => BranchService.assignManager(branchId, managerEmployeeId),
    removeManager: (branchId) => BranchService.removeManager(branchId),
    changeParentBranch: (branchId, parentBranchId) => BranchService.changeParentBranch(branchId, parentBranchId),

    // Business relationships
    getWithEmployees: () => BranchService.getWithEmployees(),
    getWithAccounts: () => BranchService.getWithAccounts(),
    getWithLoans: () => BranchService.getWithLoans(),

    // Search and administration
    search: (params) => BranchService.search(params),

    // Validation and usage
    isBranchCodeExists: (branchCode) => BranchService.isBranchCodeExists(branchCode),
    isIfscCodeExists: (ifscCode) => BranchService.isIfscCodeExists(ifscCode),
    isMicrCodeExists: (micrCode) => BranchService.isMicrCodeExists(micrCode),
    isInUse: (branchId) => BranchService.isInUse(branchId),
    canBeDeleted: (branchId) => BranchService.canBeDeleted(branchId),
};

export default BranchApi;
