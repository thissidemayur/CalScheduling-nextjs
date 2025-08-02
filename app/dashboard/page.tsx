import React from "react";
import { authenticatedUser } from "../utils/hook";

export default async function DashboardPage() {
  await authenticatedUser();
  return <div>Dashboard JI</div>;
}
