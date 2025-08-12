"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onSocketPreError = onSocketPreError;
exports.onSocketPostError = onSocketPostError;
function onSocketPreError(e) {
    console.error("Socket pre-upgrade error:", e.message);
}
function onSocketPostError(e) {
    console.error("Socket post-upgrade error:", e.message);
}
