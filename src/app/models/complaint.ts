export interface Complaint {
  id?: string;
  userId: string;
  userName: string;
  userEmail: string;
  userMobileNo: string;
  complaintType: string;
  documentType: string;
  subject: string;
  description: string;
  attachmentUrl?: string;
  status: ComplaintStatus;
  createdDate?: Date;
  updatedDate?: Date;
  adminNotes?: string;
  resolutionDate?: Date;
}

export interface ComplaintType {
  id: string;
  name: string;
  description: string;
}

export interface DocumentType {
  id: string;
  name: string;
  description: string;
}

export enum ComplaintStatus {
  Applied = 'Applied',
  Pending = 'Pending',
  Completed = 'Completed',
  Rejected = 'Rejected'
}

export interface ComplaintResponse {
  id: string;
  userId: string;
  complaintType: string;
  status: ComplaintStatus;
  createdDate: Date;
  updatedDate: Date;
}
