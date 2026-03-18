import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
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
import { Router } from '@angular/router';
import { ComplaintService } from '../../services/complaint.service';
import { SessionService } from '../../services/session.service';
import { Complaint, ComplaintStatus } from '../../models/complaint';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-dashboard',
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
    MatTooltipModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit, OnDestroy {
  complaintService = inject(ComplaintService);
  sessionService = inject(SessionService);
  router = inject(Router);

  complaints = signal<Complaint[]>([]);
  isLoading = signal(false);
  userName = signal('User');
  userEmail = signal('');
  lastRefreshed = signal(new Date());
  autoRefreshInterval = signal<number>(30000); // 30 seconds
  isAutoRefreshEnabled = signal(true);

  // Statistics
  totalComplaints = signal(0);
  appliedComplaints = signal(0);
  pendingComplaints = signal(0);
  completedComplaints = signal(0);

  displayedColumns: string[] = ['complaintType', 'subject', 'status', 'createdDate'];

  ComplaintStatus = ComplaintStatus;

  private refreshSubscription: Subscription | null = null;

  ngOnInit() {
    this.loadUserData();
    this.loadComplaints();
    this.setupAutoRefresh();
  }

  ngOnDestroy() {
    if (this.refreshSubscription) {
      this.refreshSubscription.unsubscribe();
    }
  }

  loadUserData() {
    const session = this.sessionService.session();
    if (session) {
      this.userName.set(session['user.fullname'] || 'User');
      this.userEmail.set(session.email || '');
    }
  }

  async loadComplaints() {
    this.isLoading.set(true);
    try {
      const userId = this.sessionService.session()?.userId;
      if (userId) {
        const res = await this.complaintService.getUserComplaints(String(userId));
        this.complaints.set(res);
        this.calculateStatistics(res);
        this.lastRefreshed.set(new Date());
      }
    } catch (err: any) {
      console.error('Error loading complaints:', err);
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

  setupAutoRefresh() {
    if (this.isAutoRefreshEnabled()) {
      this.refreshSubscription = interval(this.autoRefreshInterval()).subscribe(() => {
        void this.loadComplaints();
      });
    }
  }

  toggleAutoRefresh() {
    this.isAutoRefreshEnabled.set(!this.isAutoRefreshEnabled());
    if (this.refreshSubscription) {
      this.refreshSubscription.unsubscribe();
    }
    if (this.isAutoRefreshEnabled()) {
      this.setupAutoRefresh();
    }
  }

  refreshNow() {
    void this.loadComplaints();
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

  goToComplaints() {
    void this.router.navigate(['/complaints']);
  }

  viewComplaint(complaintId: string | undefined) {
    if (complaintId) {
      void this.router.navigate(['/complaint', complaintId]);
    }
  }

  createNewComplaint() {
    void this.router.navigate(['/complaints']);
  }
}
