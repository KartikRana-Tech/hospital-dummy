import React from "react";
import styles from "./Invoices.module.scss";
import Image from "next/image";
import { IoMdPrint } from "react-icons/io";
const Invoices = () => {
  const bill = [
    {
      no: "1",
      name: "Hospital Charges",
      qty: "1",
      rate: "125",
      ttl: "125",
    },
    {
      no: "2",
      name: "Medicine ",
      qty: "1",
      rate: "200",
      ttl: "200",
    },
    {
      no: "3",
      name: "Special Visit Fee (Doctor) ",
      qty: "1",
      rate: "400",
      ttl: "400",
    },
  ];
  return (
    <div className={styles.all_element}>
      <div className={`${styles.invoice_parent} small_container`}>
        <div className={`${styles.outter_main} cmargin`}>
          <div className={styles.invoice_slip}>
            <div className={styles.security_holder}>
              <div className={styles.heading_up}>
                <div className={styles.logo_side}>
                  <div className={styles.content}>
                    <Image
                      src="/Images/doctrislogo.png"
                      height={22}
                      width={115}
                      alt="loading."
                    />
                    <h6>Address :</h6>
                    <span className={styles.address}>
                      1419 Riverwood Drive,
                      <br />
                      Redding, CA 96001
                    </span>
                  </div>
                </div>
                <div className={styles.info_side}>
                  <div className={styles.invoice_info}>
                    <div className={styles.span_holder}>
                      <span className={styles.left_content}>Invoice no. :</span>
                      <span className={styles.right_content}>
                        #546345442jnn
                      </span>
                    </div>
                    <div className={styles.span_holder}>
                      <span className={styles.left_content}>Email :</span>
                      <span className={styles.right_content}>
                        info@doctriscom
                      </span>
                    </div>
                    <div className={styles.span_holder}>
                      <span className={styles.left_content}>Phone :</span>
                      <span className={styles.right_content}>
                        (+12) 1546-456-856
                      </span>
                    </div>

                    <div className={styles.span_holder}>
                      <span className={styles.left_content}>Website :</span>
                      <span className={styles.right_content}>
                        www.doctis.com
                      </span>
                    </div>

                    <div className={styles.span_holder}>
                      <span className={styles.left_content}>
                        Patient Name :
                      </span>
                      <span className={styles.right_content}>
                        {" "}
                        Maxky Skeens
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.content_div2}>
                <div className={styles.logo_side}>
                  <div className={styles.content}>
                    <h5>
                      Invoice <span className={styles.status}>Paid</span>
                    </h5>
                    <h6>Surgery (Gynecology) :</h6>
                  </div>
                </div>
                <div className={styles.info_side}>
                  <div className={styles.invoice_info}>
                    <div className={styles.span_holder}>
                      <span className={styles.left_content}> Issue Dt. :</span>
                      <span className={styles.right_content}>
                        25th Sep. 2020
                      </span>
                    </div>
                    <div className={styles.span_holder}>
                      <span className={styles.left_content}>Due Dt. :</span>
                      <span className={styles.right_content}>
                        11th Oct. 2020
                      </span>
                    </div>
                    <div className={styles.span_holder}>
                      <span className={styles.left_content}>Dr.Name :</span>
                      <span className={styles.right_content}>
                        Dr.Calvin Johnson
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.table_holder}>
                <div className={styles.table_list}>
                  <table>
                    <thead>
                      <tr>
                        <th>No.</th>
                        <th>Item</th>
                        <th>Qty</th>
                        <th>Rate</th>
                        <th>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bill?.map((item, index) => (
                        <tr key={index}>
                          <td>{item.no}</td>
                          <td>{item.name}</td>
                          <td>{item.qty}</td>
                          <td>{item.rate}</td>
                          <td>{item.ttl}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className={styles.bill_total}>
                  <div className={styles.info_side}>
                    <div className={styles.invoice_info}>
                      <div className={styles.span_holder}>
                        <span className={styles.left_content}> Subtotal :</span>
                        <span className={styles.right_content}>$520</span>
                      </div>
                      <div className={styles.span_holder}>
                        <span className={styles.left_content}>Taxes : </span>
                        <span className={styles.right_content}>0</span>
                      </div>
                      <div className={styles.span_holder}>
                        <span className={styles.left_content}>Total</span>
                        <span className={styles.right_content}>$520</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.invoice_foot}>
                  <div className={styles.left_text}>
                    <span className={styles.customer_contact}>
                      Customer Services :
                    </span>
                    <span className={styles.contact_no}>
                      (+12) 12323-2432-121
                    </span>
                  </div>
                  <div className={styles.right_text}>
                    <span className={styles.term_no}>Terms & Conditions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.print}>
            <button>
              <IoMdPrint />
              Print
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Invoices;
