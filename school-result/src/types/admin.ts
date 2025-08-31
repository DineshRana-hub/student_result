export interface IAdmin {
  _id?: string;
  name: string;
  email: string;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IAdminLoginDto {
  email: string;
  password: string;
}
