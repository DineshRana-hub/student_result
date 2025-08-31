 interface IBaseAudit {
  createdBy: string;     // userId of creator
  createdAt: Date;
  updatedBy?: string;    // userId of last updater
  updatedAt?: Date;
  deletedBy?: string;    // userId of who soft deleted
  deletedAt?: Date;
}
