export function mapSchoolResponse(s: any): ISchool {
  let status: ISchool["status"] = "pending";
  if (s.isDeleted) status = "blocked";
  else if (s.isVerified) status = "verified";

  return {
    _id: s._id,
    name: s.name,
    email: s.email,
    phoneNumber: s.phoneNumber,
    location: s.location,
    establishedYear: s.establishedYear,
    website: s.website,
    principal: s.principal,
    staffCount: s.staffCount,
    studentCount: s.studentCount,
    documents: s.documents,
    isOtpVerified: s.isOtpVerified,
    isVerified: s.isVerified,
    isDeleted: s.isDeleted,
    status,
    createdAt: s.createdAt,
    updatedAt: s.updatedAt,
  };
}
