import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { Assignment, Submission } from '../models/assignment.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl;

  // Mock data for demonstration (replace with actual API calls)
  private mockAssignments: Assignment[] = [
    {
      id: 1,
      title: 'Research Paper on AI Ethics',
      course: 'Computer Science',
      dueDate: new Date('2023-12-15'),
      instructions: 'Write a 10-page research paper on the ethical implications of artificial intelligence in modern society. Include at least 5 academic references and follow APA formatting guidelines.',
      submitted: false
    },
    {
      id: 2,
      title: 'Calculus Problem Set #5',
      course: 'Mathematics',
      dueDate: new Date('2023-11-30'),
      instructions: 'Complete problems 1-20 from chapter 7. Show all your work and box your final answers. Submit as a PDF document.',
      submitted: true,
      submissionDate: new Date('2023-11-28'),
      submissionType: 'file',
      submittedFileName: 'calculus_ps5.pdf'
    },
    {
      id: 3,
      title: 'Shakespeare Sonnet Analysis',
      course: 'Literature',
      dueDate: new Date('2023-12-05'),
      instructions: 'Analyze Sonnet 18 by William Shakespeare. Discuss themes, literary devices, and historical context. Your analysis should be 800-1000 words.',
      submitted: false
    },
    {
      id: 4,
      title: 'Chemistry Lab Report',
      course: 'Science',
      dueDate: new Date('2023-11-25'),
      instructions: 'Write a lab report for Experiment 3: Chemical Reactions. Include introduction, methodology, results, discussion, and conclusion sections.',
      submitted: true,
      submissionDate: new Date('2023-11-24'),
      submissionType: 'text',
      submissionContent: 'In this experiment, we observed several chemical reactions...'
    }
  ];

  constructor(private http: HttpClient) { }

  getAssignments(): Observable<Assignment[]> {
    // Use mock data in development, real API in production
    if (environment.mockData) {
      return of(this.mockAssignments).pipe(
        delay(500) // Simulate network delay
      );
    }
    
    return this.http.get<Assignment[]>(`${this.apiUrl}assignments`);
  }

  getAssignment(id: number): Observable<Assignment> {
    // Use mock data in development, real API in production
    if (environment.mockData) {
      const assignment = this.mockAssignments.find(a => a.id === id);
      return of(assignment!).pipe(
        delay(300) // Simulate network delay
      );
    }
    
    return this.http.get<Assignment>(`${this.apiUrl}assignments/${id}`);
  }

  submitAssignment(submission: Submission): Observable<any> {
    // Use mock data in development, real API in production
    if (environment.mockData) {
      // Update the mock data to simulate submission
      const assignment = this.mockAssignments.find(a => a.id === submission.assignmentId);
      if (assignment) {
        assignment.submitted = true;
        assignment.submissionDate = new Date();
        assignment.submissionType = submission.type;
        
        if (submission.type === 'text') {
          assignment.submissionContent = submission.content;
        } else if (submission.type === 'file' && submission.file) {
          assignment.submittedFileName = submission.file.name;
        }
      }
      
      return of({ success: true }).pipe(
        delay(800) // Simulate network delay
      );
    }
    
    const formData = new FormData();
    formData.append('assignmentId', submission.assignmentId.toString());
    formData.append('type', submission.type);
    if (submission.type === 'text') {
      formData.append('content', submission.content || '');
    } else if (submission.type === 'file' && submission.file) {
      formData.append('file', submission.file);
    }
    return this.http.post(`${this.apiUrl}assignments/${submission.assignmentId}/submit`, formData);
  }
}