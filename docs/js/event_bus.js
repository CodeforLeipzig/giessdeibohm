const listeners = {};

export const on = (event, fn) => {
  (listeners[event] = listeners[event] || []).push(fn);
};

export const emit = (event, payload) => {
  (listeners[event] || []).forEach((fn) => fn(payload));
};
