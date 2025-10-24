import React from "react";
import styles from "./Invoice.module.scss";
import Image from "next/image";
const Invoice = () => {
  const invoices = [
    {
      name: "John Doe",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      invoiceNo: "INV-1001",
      phone: "+91 9876543210",
      amount: 2500,
      date: "2025-09-01",
      status: "Paid",
    },
    {
      name: "Jane Smith",
      image: "https://randomuser.me/api/portraits/women/28.jpg",
      invoiceNo: "INV-1002",
      phone: "+91 9123456789",
      amount: 1800,
      date: "2025-09-02",
      status: "Unpaid",
    },
    {
      name: "Michael Johnson",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      invoiceNo: "INV-1003",
      phone: "+91 9988776655",
      amount: 3200,
      date: "2025-09-03",
      status: "Paid",
    },
    {
      name: "Emily Davis",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      invoiceNo: "INV-1004",
      phone: "+91 9090909090",
      amount: 2750,
      date: "2025-09-04",
      status: "Unpaid",
    },
    {
      name: "Robert Brown",
      image: "https://randomuser.me/api/portraits/men/12.jpg",
      invoiceNo: "INV-1005",
      phone: "+91 8800223344",
      amount: 1500,
      date: "2025-09-05",
      status: "Paid",
    },
    {
      name: "Sophia Wilson",
      image: "https://randomuser.me/api/portraits/women/50.jpg",
      invoiceNo: "INV-1006",
      phone: "+91 9988223344",
      amount: 2100,
      date: "2025-09-06",
      status: "Unpaid",
    },
    {
      name: "David Miller",
      image: "https://randomuser.me/api/portraits/men/60.jpg",
      invoiceNo: "INV-1007",
      phone: "+91 9776655443",
      amount: 4000,
      date: "2025-09-07",
      status: "Paid",
    },
    {
      name: "Olivia Taylor",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      invoiceNo: "INV-1008",
      phone: "+91 9556677889",
      amount: 3500,
      date: "2025-09-08",
      status: "Unpaid",
    },
    {
      name: "Daniel Anderson",
      image: "https://randomuser.me/api/portraits/men/22.jpg",
      invoiceNo: "INV-1009",
      phone: "+91 9332211009",
      amount: 2900,
      date: "2025-09-09",
      status: "Paid",
    },
    {
      name: "Ava Martinez",
      image: "https://randomuser.me/api/portraits/women/30.jpg",
      invoiceNo: "INV-1010",
      phone: "+91 9223344556",
      amount: 3100,
      date: "2025-09-10",
      status: "Unpaid",
    },
  ];

  return (
    <>
      <div className={styles.invoice_container}>
        <h2>Invoice list </h2>
        <div className={styles.table_container}>
          <table>
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Name</th>
                <th>Phone </th>
                <th>Amount</th>
                <th>Generate(Dt.)</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {invoices?.map((item, index) => (
                <tr key={index}>
                  <td>{item.invoiceNo}</td>
                  <td>
                    <div className={styles.image_div}>
                      <Image
                        src={item.image}
                        alt="loading."
                        height={45}
                        width={45}
                      />
                      {item.name}
                    </div>
                  </td>
                  <td>{item.phone}</td>
                  <td>{item.amount}</td>
                  <td>{item.date}</td>
                  <td>
                    <div
                      className={
                        item.status === "Paid"
                          ? styles.status_paid
                          : styles.status_unpaid
                      }
                    >
                      {item.status}
                    </div>
                  </td>
                  <td>
                    <div className={styles.button_holder}>
                      <button>View</button>
                      <button className={styles.print_btn}>Print</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Invoice;
