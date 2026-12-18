import { NgModule } from '@angular/core';
import { NavigatorNode, hookNavigator, hookRoute } from '@c8y/ngx-components';

@NgModule({
  providers: [
    hookRoute({
      path: 'translations/text-translation/context-indicators-translation',
      loadComponent: () =>
        import('./text-translation-context-indicators.component').then(
          (m) => m.TextTranslationContextIndicatorsComponent,
        ),
    }),
    hookNavigator(
      new NavigatorNode({
        priority: 999,
        path: 'translations/text-translation/context-indicators-translation',
        icon: 'rocket',
        label: 'Context indicators',
        parent: 'Translations',
      }),
    ),
  ],
})
export class TextTranslationContextIndicatorsModule {}
