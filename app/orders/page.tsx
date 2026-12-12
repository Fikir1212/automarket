import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function OrdersPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  // Fetch all orders for this specific user, including the items and products
  const orders = await prisma.order.findMany({
    where: { customerId: user.id },
    include: {
      orderItems: {
        include: {
          product: {
            include: { vendor: true }
          }
        }
      }
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-black">My Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500">You haven't bought anything yet.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white border rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-center border-b pb-4 mb-4">
                <div>
                  <p className="font-bold text-black">Order #{order.id.slice(-6).toUpperCase()}</p>
                  <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-black text-lg">${(order.total / 100).toFixed(2)}</p>
                  <p className="text-sm text-green-600 font-bold">{order.status}</p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                {order.orderItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div>
                      <p className="font-semibold text-black">{item.product.name}</p>
                      <p className="text-gray-500">Sold by: {item.product.vendor.storeName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-600">Qty: {item.quantity}</p>
                      <p className="font-bold text-black">${(item.price / 100).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}