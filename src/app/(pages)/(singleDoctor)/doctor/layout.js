import SideBar from "@/app/CustomComponents/SideBar/SideBar";
import React from "react";
import styles from "./layout.module.scss";

const EmployesLayout = ({ children }) => {
  return (
    <div className={styles.layout_parent}>
      <SideBar />
      {children}
    </div>
  );
};

export default EmployesLayout;
