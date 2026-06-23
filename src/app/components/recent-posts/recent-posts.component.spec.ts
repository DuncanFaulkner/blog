import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecentPostsComponent } from './recent-posts.component';
import { ContentService } from '../../services/content.service';

describe('RecentPostsComponent', () => {
  let component: RecentPostsComponent;
  let fixture: ComponentFixture<RecentPostsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecentPostsComponent],
      // Stub ContentService so injectContentFiles (which needs Analog's
      // RenderTaskService at runtime) isn't invoked inside the test injector.
      providers: [{ provide: ContentService, useValue: { blogs: [] } }],
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RecentPostsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
