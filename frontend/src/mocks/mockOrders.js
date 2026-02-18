const ORDERS_KEY = 'gundish_mock_orders_v1';

function loadOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveOrders(list) {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(list));
  } catch (e) {
    // ignore
  }
}

export function createMockOrder(data) {
  const orders = loadOrders();
  const id = `o-${Date.now()}`;
  const order = { id, createdAt: new Date().toISOString(), status: 'pending', ...data };
  orders.unshift(order);
  saveOrders(orders);
  return order;
}

export function listMockOrders() {
  return loadOrders();
}

export default { createMockOrder, listMockOrders };
