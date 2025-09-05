import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

// PrimeNG modules
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { SelectButtonModule } from 'primeng/selectbutton';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { FileUploadModule } from 'primeng/fileupload';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { Assignment, Submission } from '../../models/assignment.model';
import { AssignmentService } from '../../services/assignment.service';

@Component({
  selector: 'app-assignment-submit',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    CardModule,
    ButtonModule,
    SelectButtonModule,
    InputTextareaModule,
    FileUploadModule,
    ProgressSpinnerModule,
    ToastModule
  ],
  templateUrl: './assignment-submit.component.html',
  styleUrl: './assignment-submit.component.css',
  providers: [MessageService]
})
export class AssignmentSubmitComponent implements OnInit {
  assignment: Assignment | null = null;
  assignmentId: number = 0;
  submissionType: 'file' | 'text' = 'text';
  textSubmission: string = '';
  selectedFile: File | null = null;
  loading: boolean = true;
  submitting: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private assignmentService: AssignmentService,
    private messageService: MessageService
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
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Failed to load assignment details'
      });
    } finally {
      this.loading = false;
    }
  }

  onFileSelect(event: any): void {
    if (event.files && event.files.length > 0) {
      this.selectedFile = event.files[0];
    }
  }

  async submitAssignment(): Promise<void> {
    if (!this.assignment) return;

    // Validate submission
    if (this.submissionType === 'text' && !this.textSubmission.trim()) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Validation Error',
        detail: 'Please enter your submission text'
      });
      return;
    }

    if (this.submissionType === 'file' && !this.selectedFile) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Validation Error',
        detail: 'Please select a file to upload'
      });
      return;
    }

    this.submitting = true;

    try {
      const submission: Submission = {
        assignmentId: this.assignmentId,
        type: this.submissionType
      };

      if (this.submissionType === 'text') {
        submission.content = this.textSubmission;
      } else if (this.submissionType === 'file' && this.selectedFile) {
        submission.file = this.selectedFile;
      }

      await this.assignmentService.submitAssignment(submission);
      
      this.messageService.add({
        severity: 'success',
        summary: 'Success',
        detail: 'Assignment submitted successfully'
      });

      // Navigate back to assignment details after a short delay
      setTimeout(() => {
        this.router.navigate(['/assignment', this.assignmentId]);
      }, 1500);
    } catch (error) {
      console.error('Error submitting assignment:', error);
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Failed to submit assignment'
      });
      this.submitting = false;
    }
  }
}