export interface Assignment {
  id: number;
  title: string;
  course: string;
  dueDate: Date;
  instructions: string;
  submitted: boolean;
  submissionDate?: Date;
  submissionType?: 'file' | 'text';
  submissionContent?: string;
  submittedFileName?: string;
}

export interface Submission {
  assignmentId: number;
  type: 'file' | 'text';
  content?: string;
  file?: File;
}