import { IAdmin, IAdminLoginDto } from '@/types/admin';

export class AdminSignupDto implements IAdmin {
  name: string;
  email: string;
  password: string;

  constructor(data: IAdmin) {
    this.name = data.name;
    this.email = data.email;
    this.password = data.password;
  }
}

export class AdminLoginDto implements IAdminLoginDto {
  email: string;
  password: string;

  constructor(data: IAdminLoginDto) {
    this.email = data.email;
    this.password = data.password;
  }
}
