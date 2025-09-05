import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

// PrimeNG modules
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TagModule } from 'primeng/tag';

import { Assignment } from '../../models/assignment.model';
import { AssignmentService } from '../../services/assignment.service';

@Component({
  selector: 'app-assignment-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    CardModule,
    ButtonModule,
    InputTextModule,
    ProgressSpinnerModule,
    TagModule
  ],
  templateUrl: './assignment-list.component.html',
  styleUrl: './assignment-list.component.css'
})
export class AssignmentListComponent implements OnInit {
  assignments: Assignment[] = [];
  filteredAssignments: Assignment[] = [];
  searchText: string = '';
  loading: boolean = true;

  constructor(
    private assignmentService: AssignmentService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.assignmentService.assignments$.subscribe(assignments => {
      this.assignments = assignments;
      this.filteredAssignments = assignments;
      this.loading = false;
    });
  }

  filterAssignments(): void {
    this.filteredAssignments = this.assignments.filter(assignment => 
      assignment.title.toLowerCase().includes(this.searchText.toLowerCase()) ||
      assignment.course.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  viewAssignment(assignment: Assignment): void {
    this.router.navigate(['/assignment', assignment.id]);
  }

  getStatusClass(dueDate: Date, submitted: boolean): string {
    if (submitted) return 'success';
    
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'danger';
    if (diffDays <= 2) return 'warning';
    return 'info';
  }

  getStatusText(dueDate: Date, submitted: boolean): string {
    if (submitted) return 'Submitted';
    
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `Due in ${diffDays} days`;
  }
}