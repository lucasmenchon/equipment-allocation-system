"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.useStore = void 0;
var STORAGE_KEYS = {
    equipments: 'eas-equipments',
    collaborators: 'eas-collaborators',
    history: 'eas-history',
    nextEquipmentId: 'eas-next-equipment-id',
    nextCollaboratorId: 'eas-next-collaborator-id',
    nextHistoryId: 'eas-next-history-id',
};
function loadFromStorage(key, fallback) {
    if (import.meta.server)
        return fallback;
    try {
        var raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    }
    catch (_a) {
        return fallback;
    }
}
function saveToStorage(key, value) {
    if (import.meta.server)
        return;
    localStorage.setItem(key, JSON.stringify(value));
}
var useStore = function () {
    var equipments = useState('equipments', function () { return loadFromStorage(STORAGE_KEYS.equipments, []); });
    var collaborators = useState('collaborators', function () { return loadFromStorage(STORAGE_KEYS.collaborators, []); });
    var history = useState('history', function () { return loadFromStorage(STORAGE_KEYS.history, []); });
    var nextEquipmentId = useState('nextEquipmentId', function () { return loadFromStorage(STORAGE_KEYS.nextEquipmentId, 1); });
    var nextCollaboratorId = useState('nextCollaboratorId', function () { return loadFromStorage(STORAGE_KEYS.nextCollaboratorId, 1); });
    var nextHistoryId = useState('nextHistoryId', function () { return loadFromStorage(STORAGE_KEYS.nextHistoryId, 1); });
    function persist() {
        saveToStorage(STORAGE_KEYS.equipments, equipments.value);
        saveToStorage(STORAGE_KEYS.collaborators, collaborators.value);
        saveToStorage(STORAGE_KEYS.history, history.value);
        saveToStorage(STORAGE_KEYS.nextEquipmentId, nextEquipmentId.value);
        saveToStorage(STORAGE_KEYS.nextCollaboratorId, nextCollaboratorId.value);
        saveToStorage(STORAGE_KEYS.nextHistoryId, nextHistoryId.value);
    }
    // Equipments
    var availableEquipments = computed(function () { return equipments.value.filter(function (e) { return !e.allocated; }); });
    var allocatedEquipments = computed(function () { return equipments.value.filter(function (e) { return e.allocated; }); });
    function addEquipment(data) {
        equipments.value.push(__assign(__assign({}, data), { id: nextEquipmentId.value++, allocatedTo: null, allocated: false, createdAt: new Date().toISOString() }));
        persist();
    }
    function updateEquipment(id, data) {
        var idx = equipments.value.findIndex(function (e) { return e.id === id; });
        if (idx !== -1) {
            equipments.value[idx] = __assign(__assign({}, equipments.value[idx]), data);
            persist();
        }
    }
    function removeEquipment(id) {
        equipments.value = equipments.value.filter(function (e) { return e.id !== id; });
        persist();
    }
    // Collaborators
    function addCollaborator(data) {
        collaborators.value.push(__assign(__assign({}, data), { id: nextCollaboratorId.value++, createdAt: new Date().toISOString() }));
        persist();
    }
    function updateCollaborator(id, data) {
        var idx = collaborators.value.findIndex(function (c) { return c.id === id; });
        if (idx !== -1) {
            collaborators.value[idx] = __assign(__assign({}, collaborators.value[idx]), data);
            persist();
        }
    }
    function removeCollaborator(id) {
        // Desalocar equipamentos primeiro
        equipments.value.forEach(function (e) {
            if (e.allocatedTo && e.allocatedTo.id === id) {
                e.allocated = false;
                e.allocatedTo = null;
            }
        });
        collaborators.value = collaborators.value.filter(function (c) { return c.id !== id; });
        persist();
    }
    // Allocation
    function allocateEquipment(equipmentIds, collaboratorId) {
        var collaborator = collaborators.value.find(function (c) { return c.id === collaboratorId; });
        if (!collaborator)
            return;
        equipmentIds.forEach(function (eqId) {
            var equipment = equipments.value.find(function (e) { return e.id === eqId; });
            if (equipment && !equipment.allocated) {
                equipment.allocated = true;
                equipment.allocatedTo = __assign({}, collaborator);
                history.value.unshift({
                    id: nextHistoryId.value++,
                    equipmentId: equipment.id,
                    equipmentName: equipment.name,
                    collaboratorId: collaborator.id,
                    collaboratorName: collaborator.name,
                    collaboratorOffice: collaborator.office,
                    action: 'alocado',
                    date: new Date().toISOString(),
                });
            }
        });
        persist();
    }
    function deallocateEquipment(equipmentId) {
        var equipment = equipments.value.find(function (e) { return e.id === equipmentId; });
        if (equipment && equipment.allocated && equipment.allocatedTo) {
            history.value.unshift({
                id: nextHistoryId.value++,
                equipmentId: equipment.id,
                equipmentName: equipment.name,
                collaboratorId: equipment.allocatedTo.id,
                collaboratorName: equipment.allocatedTo.name,
                collaboratorOffice: equipment.allocatedTo.office,
                action: 'desalocado',
                date: new Date().toISOString(),
            });
            equipment.allocated = false;
            equipment.allocatedTo = null;
            persist();
        }
    }
    // Stats
    var stats = computed(function () { return ({
        totalEquipments: equipments.value.length,
        available: availableEquipments.value.length,
        allocated: allocatedEquipments.value.length,
        totalCollaborators: collaborators.value.length,
        totalAllocations: history.value.filter(function (h) { return h.action === 'alocado'; }).length,
        totalDeallocations: history.value.filter(function (h) { return h.action === 'desalocado'; }).length,
        categoryCounts: equipments.value.reduce(function (acc, e) {
            acc[e.category] = (acc[e.category] || 0) + 1;
            return acc;
        }, {}),
        officeCounts: collaborators.value.reduce(function (acc, c) {
            acc[c.office] = (acc[c.office] || 0) + 1;
            return acc;
        }, {}),
    }); });
    // Search
    function searchEquipments(query) {
        var q = query.toLowerCase();
        return equipments.value.filter(function (e) {
            var _a;
            return e.name.toLowerCase().includes(q) ||
                e.category.toLowerCase().includes(q) ||
                e.serialNumber.toLowerCase().includes(q) ||
                ((_a = e.allocatedTo) === null || _a === void 0 ? void 0 : _a.name.toLowerCase().includes(q));
        });
    }
    function searchCollaborators(query) {
        var q = query.toLowerCase();
        return collaborators.value.filter(function (c) {
            return c.name.toLowerCase().includes(q) ||
                c.office.toLowerCase().includes(q) ||
                c.department.toLowerCase().includes(q) ||
                c.email.toLowerCase().includes(q);
        });
    }
    // Export
    function exportData() {
        return JSON.stringify({
            equipments: equipments.value,
            collaborators: collaborators.value,
            history: history.value,
        }, null, 2);
    }
    function importData(jsonString) {
        try {
            var data = JSON.parse(jsonString);
            if (data.equipments)
                equipments.value = data.equipments;
            if (data.collaborators)
                collaborators.value = data.collaborators;
            if (data.history)
                history.value = data.history;
            // Recalculate IDs
            nextEquipmentId.value = Math.max.apply(Math, __spreadArray([0], equipments.value.map(function (e) { return e.id; }), false)) + 1;
            nextCollaboratorId.value = Math.max.apply(Math, __spreadArray([0], collaborators.value.map(function (c) { return c.id; }), false)) + 1;
            nextHistoryId.value = Math.max.apply(Math, __spreadArray([0], history.value.map(function (h) { return h.id; }), false)) + 1;
            persist();
            return true;
        }
        catch (_a) {
            return false;
        }
    }
    function clearAllData() {
        equipments.value = [];
        collaborators.value = [];
        history.value = [];
        nextEquipmentId.value = 1;
        nextCollaboratorId.value = 1;
        nextHistoryId.value = 1;
        persist();
    }
    function clearHistory() {
        history.value = [];
        nextHistoryId.value = 1;
        persist();
    }
    return {
        equipments: equipments,
        collaborators: collaborators,
        history: history,
        availableEquipments: availableEquipments,
        allocatedEquipments: allocatedEquipments,
        stats: stats,
        addEquipment: addEquipment,
        updateEquipment: updateEquipment,
        removeEquipment: removeEquipment,
        addCollaborator: addCollaborator,
        updateCollaborator: updateCollaborator,
        removeCollaborator: removeCollaborator,
        allocateEquipment: allocateEquipment,
        deallocateEquipment: deallocateEquipment,
        searchEquipments: searchEquipments,
        searchCollaborators: searchCollaborators,
        exportData: exportData,
        importData: importData,
        clearAllData: clearAllData,
        clearHistory: clearHistory,
    };
};
exports.useStore = useStore;
