"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useToast = useToast;
function useToast() {
    function toast(message, type) {
        if (type === void 0) { type = 'info'; }
        if (import.meta.client && window.__addToast) {
            window.__addToast(message, type);
        }
    }
    return {
        success: function (msg) { return toast(msg, 'success'); },
        error: function (msg) { return toast(msg, 'error'); },
        info: function (msg) { return toast(msg, 'info'); },
    };
}
