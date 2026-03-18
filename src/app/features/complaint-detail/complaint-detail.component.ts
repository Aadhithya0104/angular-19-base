import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { AlertService } from '../../services/alert.service';
import { ComplaintService } from '../../services/complaint.service';
import { Complaint, ComplaintStatus } from '../../models/complaint';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-complaint-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatDividerModule,
    MatChipsModule,
    MatProgressBarModule
  ],
  templateUrl: './complaint-detail.component.html',
  styleUrl: './complaint-detail.component.scss'
})
export class ComplaintDetailComponent implements OnInit {
  router = inject(Router);
  route = inject(ActivatedRoute);
  alert = inject(AlertService);
  complaintService = inject(ComplaintService);

  complaint = signal<Complaint | null>(null);
  isLoading = signal(false);
  ComplaintStatus = ComplaintStatus;

  ngOnInit() {
    this.loadComplaint();
  }

  async loadComplaint() {
    this.isLoading.set(true);
    try {
      const id = this.route.snapshot.paramMap.get('id');
      if (id) {
        const res = await this.complaintService.getComplaintById(id);
        this.complaint.set(res);
      }
    } catch (err: any) {
      console.error('Error loading complaint:', err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to load complaint details',
      });
      void this.router.navigate(['/complaints']);
    } finally {
      this.isLoading.set(false);
    }
  }

  goBack() {
    void this.router.navigate(['/complaints']);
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
}
