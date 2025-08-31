 interface School {
  id: string;
  name: string;
  location: string;
  principal: string;
  students: number;
  status: "Active" | "Inactive";
}

 interface Activity {
  id: string;
  message: string;
  timestamp: string;
}
