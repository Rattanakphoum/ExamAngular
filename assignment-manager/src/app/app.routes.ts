import { Routes } from '@angular/router';
import { AssignmentListComponent } from './components/assignment-list/assignment-list.component';
import { AssignmentDetailComponent } from './components/assignment-detail/assignment-detail.component';
import { AssignmentSubmitComponent } from './components/assignment-submit/assignment-submit.component';

export const routes: Routes = [
  { path: '', component: AssignmentListComponent, title: 'Assignments' },
  { path: 'assignment/:id', component: AssignmentDetailComponent, title: 'Assignment Details' },
  { path: 'assignment/:id/submit', component: AssignmentSubmitComponent, title: 'Submit Assignment' },
  { path: '**', redirectTo: '' }
];