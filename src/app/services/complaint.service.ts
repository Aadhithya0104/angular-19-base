import { inject, Injectable } from '@angular/core';
import { DataService } from './data.service';
import { Complaint, ComplaintStatus } from '../models/complaint';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ComplaintService {
  dataService = inject(DataService);
  
  #complaints = new BehaviorSubject<Complaint[]>([]);
  complaints$ = this.#complaints.asObservable();

  constructor() { }

  // Create a new complaint/request
  createComplaint(complaint: Complaint) {
    return this.dataService.post<Complaint>('/complaint', complaint);
  }

  // Get complaints for a user
  getUserComplaints(userId: string) {
    return this.dataService.get<Complaint[]>(`/complaint/user/${userId}`);
  }

  // Get all complaints (Admin Only)
  getAllComplaints() {
    return this.dataService.get<Complaint[]>('/complaint');
  }

  // Get complaint by ID
  getComplaintById(complaintId: string) {
    return this.dataService.get<Complaint>(`/complaint/${complaintId}`);
  }

  // Update complaint status (Admin Only)
  updateComplaintStatus(complaintId: string, status: ComplaintStatus, adminNotes?: string) {
    return this.dataService.put<Complaint>(`/complaint/${complaintId}/status`, {
      status,
      adminNotes
    });
  }

  // Update complaint with admin notes
  updateComplaintWithNotes(complaintId: string, status: ComplaintStatus, adminNotes: string) {
    return this.dataService.put<Complaint>(`/complaint/${complaintId}/status`, {
      status,
      adminNotes,
      resolutionDate: new Date()
    });
  }

  // Delete complaint
  deleteComplaint(complaintId: string) {
    return this.dataService.delete(`/complaint/${complaintId}`);
  }

  // Get complaint statistics
  getComplaintStats() {
    return this.dataService.get<any>('/complaint');
  }
}
