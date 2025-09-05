import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { By } from '@angular/platform-browser';
import { MenubarModule } from 'primeng/menubar';
import { ToastModule } from 'primeng/toast';

import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        MenubarModule,
        ToastModule,
        AppComponent
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('should have the correct title', () => {
    expect(component.title).toEqual('Assignment Manager');
  });

  it('should render navigation menu', () => {
    const menuElement = fixture.debugElement.query(By.css('p-menubar'));
    expect(menuElement).toBeTruthy();
  });

  it('should have menu items', () => {
    expect(component.items.length).toBeGreaterThan(0);
  });

  it('should have router outlet', () => {
    const routerOutlet = fixture.debugElement.query(By.css('router-outlet'));
    expect(routerOutlet).toBeTruthy();
  });

  it('should have toast component', () => {
    const toastElement = fixture.debugElement.query(By.css('p-toast'));
    expect(toastElement).toBeTruthy();
  });
});