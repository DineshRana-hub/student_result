


export const schoolService = {
  async getSchools(): Promise<School[]> {
    return [
      {
        id: "1",
        name: "Springfield High",
        location: "Springfield",
        principal: "John Doe",
        students: 500,
        status: "Active",
      },
      {
        id: "2",
        name: "Greenwood School",
        location: "Greenwood",
        principal: "Jane Smith",
        students: 300,
        status: "Active",
      },
    ];
  },

  async getStats() {
    return {
      totalSchools: 10,
      totalPrincipals: 10,
      totalTeachers: 100,
      totalStudents: 5000,
    };
  },

  async getActivities(): Promise<Activity[]> {
    return [
      {
        id: "1",
        message: "Springfield High added a new principal",
        timestamp: "2025-08-26 10:00 AM",
      },
      {
        id: "2",
        message: "Greenwood School updated student count",
        timestamp: "2025-08-26 11:00 AM",
      },
    ];
  },
};
