import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { ComplaintService } from '../../services/complaint.service';
import { SessionService } from '../../services/session.service';
import { Complaint, ComplaintStatus } from '../../models/complaint';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatCardModule,
    MatChipsModule,
    MatProgressBarModule,
    MatTableModule,
    MatDividerModule,
    MatTooltipModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule
  ],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent implements OnInit {
  complaintService = inject(ComplaintService);
  sessionService = inject(SessionService);
  router = inject(Router);
  fb = inject(FormBuilder);

  complaints = signal<Complaint[]>([]);
  filteredComplaints = signal<Complaint[]>([]);
  isLoading = signal(false);
  selectedComplaintId = signal<string | null>(null);
  selectedComplaint = computed(() => {
    const complaintId = this.selectedComplaintId();
    if (!complaintId) return undefined;
    return this.complaints().find(c => c.id === complaintId);
  });

  // Statistics
  totalComplaints = signal(0);
  appliedComplaints = signal(0);
  pendingComplaints = signal(0);
  completedComplaints = signal(0);

  displayedColumns: string[] = ['id', 'userName', 'complaintType', 'subject', 'status', 'createdDate', 'actions'];
  filterStatus = signal<ComplaintStatus | ''>('');
  searchText = signal('');

  ComplaintStatus = ComplaintStatus;

  ngOnInit() {
    this.loadAllComplaints();
  }

  async loadAllComplaints() {
    this.isLoading.set(true);
    try {
      const res = await this.complaintService.getAllComplaints();
      this.complaints.set(res);
      this.filteredComplaints.set(res);
      this.calculateStatistics(res);
    } catch (err: any) {
      console.error('Error loading complaints:', err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to load complaints',
      });
    } finally {
      this.isLoading.set(false);
    }
  }

  calculateStatistics(complaints: Complaint[]) {
    this.totalComplaints.set(complaints.length);
    this.appliedComplaints.set(
      complaints.filter(c => c.status === ComplaintStatus.Applied).length
    );
    this.pendingComplaints.set(
      complaints.filter(c => c.status === ComplaintStatus.Pending).length
    );
    this.completedComplaints.set(
      complaints.filter(c => c.status === ComplaintStatus.Completed).length
    );
  }

  applyFilters() {
    let filtered = [...this.complaints()];

    // Filter by status
    if (this.filterStatus()) {
      filtered = filtered.filter(c => c.status === this.filterStatus());
    }

    // Filter by search text
    if (this.searchText()) {
      const search = this.searchText().toLowerCase();
      filtered = filtered.filter(
        c =>
          c.subject.toLowerCase().includes(search) ||
          c.description.toLowerCase().includes(search) ||
          c.userName.toLowerCase().includes(search) ||
          c.userEmail.toLowerCase().includes(search)
      );
    }

    this.filteredComplaints.set(filtered);
  }

  onFilterStatusChange() {
    this.applyFilters();
  }

  onSearchChange() {
    this.applyFilters();
  }

  onSearchInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchText.set(input.value);
    this.onSearchChange();
  }

  getStatusColor(status: ComplaintStatus): string {
    switch (status) {
      case ComplaintStatus.Applied:
        return 'primary';
      case ComplaintStatus.Pending:
        return 'warn';
      case ComplaintStatus.Completed:
        return 'accent';
      case ComplaintStatus.Rejected:
        return 'error';
      default:
        return '';
    }
  }

  viewComplaint(complaint: Complaint) {
    this.selectedComplaintId.set(complaint.id || null);
  }

  closeDetailView() {
    this.selectedComplaintId.set(null);
  }

  async updateComplaintStatus(complaintId: string, newStatus: ComplaintStatus) {
    const result = await Swal.fire({
      title: 'Update Status',
      input: 'textarea',
      inputLabel: 'Admin Notes',
      inputPlaceholder: 'Enter your notes about this complaint...',
      inputAttributes: {
        'style': 'width: 100%; max-width: 100%;'
      },
      showCancelButton: true,
      confirmButtonText: 'Update',
      cancelButtonText: 'Cancel',
    });

    if (result.value !== undefined && result.value) {
      this.isLoading.set(true);
      try {
        await this.complaintService.updateComplaintStatus(complaintId, newStatus, result.value);
        Swal.fire({
          icon: 'success',
          title: 'Updated',
          text: 'Complaint status has been updated',
        });
        this.loadAllComplaints();
        this.closeDetailView();
      } catch (err: any) {
        console.error('Error updating complaint:', err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to update complaint status',
        });
      } finally {
        this.isLoading.set(false);
      }
    }
  }

  logout() {
    this.sessionService.clear();
    void this.router.navigate(['/login']);
  }
}
