import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Assignment, Submission } from '../models/assignment.model';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class AssignmentService {
  private assignmentsSubject = new BehaviorSubject<Assignment[]>([]);
  assignments$ = this.assignmentsSubject.asObservable();

  constructor(private apiService: ApiService) {
    this.loadAssignments();
  }

  loadAssignments(): void {
    this.apiService.getAssignments().subscribe(assignments => {
      this.assignmentsSubject.next(assignments);
    });
  }

  getAssignment(id: number): Promise<Assignment> {
    return this.apiService.getAssignment(id).toPromise()
      .then(assignment => {
        if (!assignment) {
          throw new Error(`Assignment with id ${id} not found`);
        }
        return assignment;
      });
  }

  submitAssignment(submission: Submission): Promise<any> {
    return this.apiService.submitAssignment(submission).toPromise()
      .then(response => {
        // Reload assignments to get updated data
        this.loadAssignments();
        return response;
      });
  }
}
