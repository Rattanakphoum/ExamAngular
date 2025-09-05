import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

// PrimeNG modules
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { PanelModule } from 'primeng/panel';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TagModule } from 'primeng/tag';

import { Assignment } from '../../models/assignment.model';
import { AssignmentService } from '../../services/assignment.service';

@Component({
  selector: 'app-assignment-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    CardModule,
    ButtonModule,
    PanelModule,
    ProgressSpinnerModule,
    TagModule
  ],
  templateUrl: './assignment-detail.component.html',
  styleUrl: './assignment-detail.component.css'
})
export class AssignmentDetailComponent implements OnInit {
  assignment: Assignment | null = null;
  assignmentId: number = 0;
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private assignmentService: AssignmentService
  ) { }

  ngOnInit(): void {
    this.assignmentId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadAssignment();
  }

  async loadAssignment(): Promise<void> {
    try {
      this.assignment = await this.assignmentService.getAssignment(this.assignmentId);
    } catch (error) {
      console.error('Error loading assignment:', error);
    } finally {
      this.loading = false;
    }
  }

  navigateToSubmit(): void {
    this.router.navigate(['/assignment', this.assignmentId, 'submit']);
  }
}