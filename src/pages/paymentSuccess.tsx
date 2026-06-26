import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import jsPDF from "jspdf";

import autoTable from "jspdf-autotable";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const lastOrder = useSelector((state: any) => state.order.lastOrder);







const downloadInvoice = () => {
  const doc = new jsPDF();

  const order = lastOrder;

  // Header
  doc.setFontSize(24);
  doc.setTextColor(255, 102, 0);
  doc.text("Invoice", 160, 20);

  doc.setFontSize(16);
  doc.setTextColor(40, 40, 40);
  doc.text("NEXORA CLOTHING", 15, 20);

  doc.setFontSize(9);
  doc.text(
    "Surat, Gujarat, India\nEmail: support@nexora.com\nPhone: +91 XXXXX XXXXX",
    15,
    28
  );

  doc.setDrawColor(0, 102, 255);
  doc.line(15, 45, 195, 45);

  // Order Details
  doc.setTextColor(255, 102, 0);
  doc.setFontSize(14);
  doc.text("Order Details", 15, 58);

  doc.setTextColor(0, 0, 0);
  doc.setFontSize(10);
  doc.text(`Order ID: #${order?.id || Date.now()}`, 15, 66);
  doc.text(
    `Order Date: ${new Date().toLocaleDateString()}`,
    15,
    73
  );

  // Customer Information
  doc.setTextColor(255, 102, 0);
  doc.setFontSize(14);
  doc.text("Customer Information", 110, 58);

  doc.setTextColor(0, 0, 0);
  doc.setFontSize(10);

  // doc.text(`Name: ${order?.customer?.name || "Customer"}`, 110, 66);
  // doc.text(`Email: ${order?.customer?.email || "-"}`, 110, 73);
  // doc.text(`Phone: ${order?.customer?.phone || "-"}`, 110, 80);

  doc.text(`Name: ${order?.customer?.name || "Customer"}`, 110, 66);
doc.text(`Email: ${order?.customer?.email || "-"}`, 110, 73);
doc.text(`Phone: ${order?.customer?.phone || "-"}`, 110, 80);
doc.text(`Address: ${order?.customer?.address || "-"}`, 110, 87);

  // Product Table
  autoTable(doc, {
    startY: 95,
    head: [["Product", "Qty", "Price", "Total"]],
    body:
      order?.items?.map((item) => [
        item.name,
        item.quantity,
        `₹${item.price}`,
        `₹${item.price * item.quantity}`,
      ]) || [],
    headStyles: {
      fillColor: [255, 102, 0],
    },
    styles: {
      fontSize: 10,
    },
  });

  const finalY = doc.lastAutoTable.finalY + 10;

  // Summary



  autoTable(doc, {
    startY: finalY,
    body: [
      ["Subtotal", `₹${order?.total || 0}`],
      ["Shipping", "₹0"],
      ["GST (18%)", `₹${((order?.total || 0) * 0.18).toFixed(2)}`],
      [
        "Grand Total",
        `₹${((order?.total || 0) * 1.18).toFixed(2)}`,
      ],
    ],
    theme: "grid",
    styles: {
      halign: "right",
    },
    columnStyles: {
      0: { halign: "left" },
    },
  });

  const paymentY = doc.lastAutoTable.finalY + 15;

  // Payment Information
  doc.setTextColor(255, 102, 0);
  doc.setFontSize(14);
  doc.text("Payment Information", 15, paymentY);

  doc.setTextColor(0, 0, 0);
  doc.setFontSize(10);

  doc.text(
    `Payment Method: ${order?.paymentMethod || "Cash on Delivery"}`,
    15,
    paymentY + 10
  );

  doc.text(
    `Payment Status: ${order?.paymentStatus || "Pending"}`,
    15,
    paymentY + 18
  );

  doc.setFontSize(8);
  doc.text(
    "This is a computer generated invoice and does not require a signature.",
    15,
    paymentY + 35
  );

  doc.save(`invoice_${Date.now()}.pdf`);
};

  return (

    <div className="container">
      <div className="top">
        <h1>🎉 Payment Successful</h1>
        <p>Your order has been placed successfully</p>
      </div>

      {/* ORDER SECTION */}
      <div className="content">
        <div className="left">
          <h2>🛒 Ordered Items</h2>

          {lastOrder?.items?.length ? (
            lastOrder.items.map((item: any) => (
              <div className="item" key={item.id}>
                <img src={item.img} alt="" />

                <div className="info">
                  <h4>{item.name}</h4>
                  <p>Quantity: {item.quantity}</p>
                </div>

                <div className="price">
                  ₹{item.price * item.quantity}
                </div>
              </div>
            ))
          ) : (
            <p>No order found</p>
          )}
        </div>

        <div className="right">
          <h2>💰 Summary</h2>

          <div className="box">
            <p>Total Amount</p>
            <h3>₹{lastOrder?.total || 0}</h3>
          </div>

          <button onClick={downloadInvoice} className="download">
            📄 Download Invoice
          </button>

          <button onClick={() => navigate("/")} className="home">
            🏠 Go to shop
          </button>
        </div>
      </div>

      {/* STYLE */}
      <style>{`
        .container {
          min-height: 100vh;
          width: 100%;
          background: #f6f8fa;
          padding: 30px 50px;
        }

        .top {
          text-align: center;
          margin-bottom: 30px;
        }

        .top h1 {
          color: #16a34a;
          font-size: 32px;
        }

        .content {
          display: flex;
          gap: 30px;
        }

        .left {
          flex: 2;
          background: white;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
        }

        .right {
          flex: 1;
          background: white;
          padding: 20px;
          border-radius: 10px;
          height: fit-content;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
        }

        .item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px;
          border-bottom: 1px solid #eee;
        }

        .item img {
          width: 50px;
          height: 50px;
          object-fit: cover;
          border-radius: 6px;
        }

        .info {
          flex: 1;
          margin-left: 15px;
        }

        .price {
          font-weight: bold;
        }

        .box {
          background: #f1f5f9;
          padding: 15px;
          border-radius: 8px;
          margin: 15px 0;
        }

        .download {
          width: 100%;
          padding: 12px;
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          margin-bottom: 10px;
        }

        .home {
          width: 100%;
          padding: 12px;
          background: #16a34a;
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .content {
            flex-direction: column;
          }

          .container {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default PaymentSuccess;