import { Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatStepperModule } from '@angular/material/stepper';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router } from '@angular/router';
import { AlertService } from '../../services/alert.service';
import { ComplaintService } from '../../services/complaint.service';
import { SessionService } from '../../services/session.service';
import { Complaint, ComplaintStatus } from '../../models/complaint';
import { DocumentTypes, ComplaintTypes } from '../../enums/complaint-types';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-complaints',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatSelectModule,
    MatStepperModule,
    MatProgressBarModule,
    MatTableModule,
    MatPaginatorModule,
    MatChipsModule,
    MatTooltipModule
  ],
  templateUrl: './complaints.component.html',
  styleUrl: './complaints.component.scss'
})
export class ComplaintsComponent implements OnInit {
  router = inject(Router);
  alert = inject(AlertService);
  complaintService = inject(ComplaintService);
  sessionService = inject(SessionService);
  fb = inject(FormBuilder);

  // Signals
  currentView = signal<'list' | 'create'>('list');
  isLoading = signal(false);
  currentStep = signal(0);
  complaints = signal<Complaint[]>([]);

  // Enums for dropdowns
  documentTypes = Object.values(DocumentTypes);
  complaintTypes = Object.values(ComplaintTypes);
  ComplaintStatus = ComplaintStatus;

  // Forms
  complaintForm = this.fb.group({
    complaintType: ['', [Validators.required]],
    documentType: ['', [Validators.required]],
    subject: ['', [Validators.required, Validators.minLength(5)]],
    description: ['', [Validators.required, Validators.minLength(20)]],
  });

  displayedColumns: string[] = ['id', 'complaintType', 'subject', 'status', 'createdDate', 'actions'];

  ngOnInit() {
    this.loadUserComplaints();
  }

  async loadUserComplaints() {
    this.isLoading.set(true);
    try {
      const userId = this.sessionService.session()?.userId;
      if (userId) {
        const res = await this.complaintService.getUserComplaints(String(userId));
        this.complaints.set(res);
      }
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

  switchToCreateView() {
    this.currentView.set('create');
    this.currentStep.set(0);
    this.complaintForm.reset();
  }

  backToListView() {
    this.currentView.set('list');
    this.loadUserComplaints();
  }

  async onCreateComplaint() {
    if (this.complaintForm.valid) {
      this.isLoading.set(true);
      try {
        const session = this.sessionService.session();
        const { complaintType, documentType, subject, description } = this.complaintForm.value;

        const complaint: Complaint = {
          userId: String(session?.userId || ''),
          userName: `${session?.userId}`,
          userEmail: session?.email!,
          userMobileNo: session?.mobileNo!,
          complaintType: complaintType!,
          documentType: documentType!,
          subject: subject!,
          description: description!,
          status: ComplaintStatus.Applied,
          createdDate: new Date(),
        };

        const res = await this.complaintService.createComplaint(complaint);

        Swal.fire({
          icon: 'success',
          title: 'Complaint Created',
          text: 'Your complaint has been submitted successfully. Complaint ID: ' + res.id,
        });

        this.complaintForm.reset();
        this.backToListView();
      } catch (err: any) {
        console.error('Error creating complaint:', err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to create complaint. Please try again.',
        });
      } finally {
        this.isLoading.set(false);
      }
    }
  }

  async viewComplaint(complaint: Complaint) {
    if (complaint.id) {
      void this.router.navigate(['/complaint', complaint.id]);
    }
  }

  async deleteComplaint(complaintId: string) {
    const result = await Swal.fire({
      title: 'Confirm Delete',
      text: 'Are you sure you want to delete this complaint?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete',
      cancelButtonText: 'Cancel',
    });

    if (result.value) {
      this.isLoading.set(true);
      try {
        await this.complaintService.deleteComplaint(complaintId);
        Swal.fire({
          icon: 'success',
          title: 'Deleted',
          text: 'Complaint has been deleted',
        });
        this.loadUserComplaints();
      } catch (err: any) {
        console.error('Error deleting complaint:', err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to delete complaint',
        });
      } finally {
        this.isLoading.set(false);
      }
    }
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

