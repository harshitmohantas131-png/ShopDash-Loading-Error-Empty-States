import React from 'react';
import { useOrders } from '../hooks/useOrders';
import OrderCard from '../components/OrderCard';
import { SkeletonCard, ErrorMessage, EmptyState } from '../components/states';

const Orders = () => {
  const { data: orders, isLoading, error, refetch } = useOrders();

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Recent Orders</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold opacity-50 cursor-not-allowed" disabled>
            Export Report
          </button>
        </div>
        <SkeletonCard count={4} variant="order" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Recent Orders</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold opacity-50 cursor-not-allowed" disabled>
            Export Report
          </button>
        </div>
        <ErrorMessage 
          message="We couldn't fetch your recent orders. Make sure you are online or try reloading the page." 
          onRetry={refetch} 
        />
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Recent Orders</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold opacity-50 cursor-not-allowed" disabled>
            Export Report
          </button>
        </div>
        <EmptyState 
          title="No Orders Found" 
          message="You haven't received any customer orders yet. They will appear here once placed."
          actionLabel="Create Manual Order"
          onAction={() => alert("Creating manual order flow...")}
        />
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Recent Orders</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700">
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {orders.map(order => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
};

export default Orders;

