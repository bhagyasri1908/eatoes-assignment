import { useState, useEffect } from 'react';
import axios from 'axios';
import { TrendingUp, DollarSign, ShoppingCart, Users } from 'lucide-react';

function Dashboard() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    topSellers: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [ordersRes, topSellersRes] = await Promise.all([
          axios.get('/api/orders?page=1&limit=1000'), // Get all orders for stats
          axios.get('/api/analytics/top-sellers')
        ]);

        const orders = ordersRes.data.orders;
        const totalOrders = orders.length;
        const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
        const pendingOrders = orders.filter(order => order.status === 'Pending').length;

        setStats({
          totalOrders,
          totalRevenue: totalRevenue.toFixed(2),
          pendingOrders,
          topSellers: topSellersRes.data
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading dashboard...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <ShoppingCart className="text-blue-600" size={24} />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalOrders}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <DollarSign className="text-green-600" size={24} />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">${stats.totalRevenue}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <Clock className="text-yellow-600" size={24} />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Orders</p>
              <p className="text-2xl font-bold text-gray-900">{stats.pendingOrders}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <TrendingUp className="text-purple-600" size={24} />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Top Sellers</p>
              <p className="text-2xl font-bold text-gray-900">{stats.topSellers.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Top Selling Items</h2>
        {stats.topSellers.length > 0 ? (
          <div className="space-y-4">
            {stats.topSellers.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded">
                <div>
                  <h3 className="font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-sm text-gray-600">{item.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-600">{item.totalSold} sold</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No sales data available</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;