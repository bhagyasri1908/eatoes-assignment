import { useState, useEffect } from 'react';
import axios from 'axios';
import { Clock, CheckCircle, XCircle, Truck } from 'lucide-react';

function OrderRow({ order, onStatusUpdate }) {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending': return <Clock className="text-yellow-500" size={16} />;
      case 'Preparing': return <Clock className="text-blue-500" size={16} />;
      case 'Ready': return <CheckCircle className="text-green-500" size={16} />;
      case 'Delivered': return <Truck className="text-green-600" size={16} />;
      case 'Cancelled': return <XCircle className="text-red-500" size={16} />;
      default: return null;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Preparing': return 'bg-blue-100 text-blue-800';
      case 'Ready': return 'bg-green-100 text-green-800';
      case 'Delivered': return 'bg-green-200 text-green-900';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-semibold text-gray-800">{order.customerName}</h3>
          <p className="text-sm text-gray-600">{order.customerEmail}</p>
          <p className="text-sm text-gray-500">
            {new Date(order.orderTime).toLocaleString()}
          </p>
        </div>
        <div className="text-right">
          <p className="font-bold text-lg text-green-600">${order.totalAmount}</p>
          <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-sm ${getStatusColor(order.status)}`}>
            {getStatusIcon(order.status)}
            {order.status}
          </div>
        </div>
      </div>

      <div className="mb-4">
        <h4 className="font-medium text-gray-700 mb-2">Items:</h4>
        <div className="space-y-1">
          {order.items.map((item, index) => (
            <div key={index} className="flex justify-between text-sm">
              <span>{item.quantity}x {item.menuItem?.name || 'Unknown Item'}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>

      {order.notes && (
        <div className="mb-4">
          <h4 className="font-medium text-gray-700">Notes:</h4>
          <p className="text-sm text-gray-600">{order.notes}</p>
        </div>
      )}

      <div className="flex gap-2">
        {['Pending', 'Preparing', 'Ready', 'Delivered'].map(status => (
          <button
            key={status}
            onClick={() => onStatusUpdate(order._id, status)}
            disabled={order.status === status}
            className={`px-3 py-1 text-xs rounded ${
              order.status === status
                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
            }`}
          >
            {status}
          </button>
        ))}
        <button
          onClick={() => onStatusUpdate(order._id, 'Cancelled')}
          className="px-3 py-1 text-xs rounded bg-red-100 text-red-700 hover:bg-red-200"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});

  const fetchOrders = async (page = 1) => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/orders?page=${page}&limit=10`);
      setOrders(response.data.orders);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      await axios.patch(`/api/orders/${orderId}/status`, { status });
      setOrders(prev => prev.map(order =>
        order._id === orderId ? { ...order, status } : order
      ));
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status');
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading orders...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Order Management</h1>

      <div className="space-y-4">
        {orders.map(order => (
          <OrderRow
            key={order._id}
            order={order}
            onStatusUpdate={updateOrderStatus}
          />
        ))}
      </div>

      {orders.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No orders found.</p>
        </div>
      )}

      {pagination.pages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              onClick={() => fetchOrders(page)}
              className={`px-3 py-1 rounded ${
                page === pagination.page
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrderManagement;