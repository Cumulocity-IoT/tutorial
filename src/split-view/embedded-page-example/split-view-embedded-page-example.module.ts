import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { hookRoute } from '@c8y/ngx-components';

@NgModule({
  imports: [CommonModule],
  providers: [
    hookRoute({
      path: 'split-view-embedded-page',
      loadComponent: () =>
        import('./split-view-embedded-page-example.component').then(
          (m) => m.SplitViewEmbeddedPageExampleComponent,
        ),
    }),
  ],
})
export class SplitViewEmbeddedPageExampleModule {}
