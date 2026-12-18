// Follows the application's Configuration tab (packages/ngx-components/application-configuration),
// which embeds the configuration pages an application provides in the details.
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import {
  C8yTranslatePipe,
  IconDirective,
  ListGroupComponent,
  ListItemBodyComponent,
  ListItemComponent,
  ListItemIconComponent,
  SplitViewComponent,
  SplitViewDetailsComponent,
  SplitViewListComponent,
  SplitViewListItemDirective,
  TitleComponent,
} from '@c8y/ngx-components';

interface ConfigurationPage {
  id: string;
  label: string;
  icon: string;
  /** The embedded page, longer than the details panel so that it scrolls. */
  content: SafeHtml;
}

/** The embedded page sets its own spacing, as the details panel gives it none. */
const PAGE_STYLE =
  'body { margin: 0; padding: 24px; font: 14px/1.5 sans-serif; color: #212121; }' +
  'li { padding: 8px 0; border-bottom: 1px solid #e6e6e6; list-style: none; }' +
  'ul { padding: 0; }';

function page(title: string, item: string): string {
  const items = Array.from({ length: 40 }, (_, index) => `<li>${item} ${index + 1}</li>`);
  return `<style>${PAGE_STYLE}</style><h3>${title}</h3><ul>${items.join('')}</ul>`;
}

@Component({
  selector: 'c8y-split-view-embedded-page-example',
  templateUrl: './split-view-embedded-page-example.component.html',
  imports: [
    C8yTranslatePipe,
    IconDirective,
    TitleComponent,
    ListGroupComponent,
    ListItemComponent,
    ListItemIconComponent,
    ListItemBodyComponent,
    SplitViewComponent,
    SplitViewListComponent,
    SplitViewListItemDirective,
    SplitViewDetailsComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SplitViewEmbeddedPageExampleComponent {
  private readonly sanitizer = inject(DomSanitizer);

  // The pages are constants written above, so they can be trusted. Never trust HTML that comes
  // from users, devices or the platform: embed such pages by URL instead.
  protected readonly pages: ConfigurationPage[] = [
    {
      id: 'retention',
      label: 'Data retention',
      icon: 'archive',
      content: this.sanitizer.bypassSecurityTrustHtml(page('Data retention', 'Retention rule')),
    },
    {
      id: 'notifications',
      label: 'Notification channels',
      icon: 'bell',
      content: this.sanitizer.bypassSecurityTrustHtml(page('Notification channels', 'Channel')),
    },
  ];
  protected readonly selected = signal<ConfigurationPage | null>(null);
}
