import React from "react";

const ComplexDashboardLayout = ({
  children,
  revinue,
  notification,
  users,
}: {
  children: React.ReactNode;
  revinue: React.ReactNode;
  notification: React.ReactNode;
  users: React.ReactNode;
}) => {
  return (
    <>
      <div>{children}</div>
      <div style={{ display: "flex" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div>{users}</div>
          <div>{revinue}</div>
        </div>
        <div style={{ display: "flex", flex: 1 }}>{notification}</div>
      </div>
    </>
  );
};

export default ComplexDashboardLayout;
