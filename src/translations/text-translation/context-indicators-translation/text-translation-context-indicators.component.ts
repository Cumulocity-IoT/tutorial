import { Component, inject } from '@angular/core';
import {
  AlarmPropertyLabelPipe,
  CoreModule,
  DatapointDescriptionPipe,
  DatapointLabelPipe,
  DatapointUnitPipe,
  EventPropertyLabelPipe,
  translateAlarmPropertyLabel,
  translateDatapointLabel,
  translateEventPropertyLabel,
} from '@c8y/ngx-components';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'text-translation-context-indicators',
  template: `
    <c8y-title>{{ 'Context indicators' | translate }}</c8y-title>
    <div class="card">
      <div class="card-header separator">
        <h4 class="card-title">{{ 'Hints for translators' | translate }}</h4>
      </div>
      <div class="card-block">
        <p>
          {{ 'Free-form context' | translate }}: {{ 'Next\`page\`' | translate }},
          {{ 'Tag\`noun\`' | translate }}
        </p>
        <p>
          {{ 'Special meaning' | translate }}: {{ 'Label\`KEEP_ORIGINAL\`' | translate }},
          {{ '+495434323210\`LOCALIZE\`' | translate }}
        </p>
      </div>
    </div>
    <div class="card">
      <div class="card-header separator">
        <h4 class="card-title">{{ 'Content translated by tenants' | translate }}</h4>
      </div>
      <div class="card-block">
        <p>{{ 'Pipes in a template' | translate }}</p>
        <ul>
          <li>{{ 'Data point label' | translate }}: {{ 'Temperature' | datapointLabel }}</li>
          <li>
            {{ 'Data point description' | translate }}: {{ 'Room sensor' | datapointDescription }}
          </li>
          <li>{{ 'Data point unit' | translate }}: {{ 'pieces' | datapointUnit }}</li>
          <li>{{ 'Event property' | translate }}: {{ 'c8y_ErrorCode' | eventPropertyLabel }}</li>
          <li>{{ 'Alarm property' | translate }}: {{ 'c8y_OperatorName' | alarmPropertyLabel }}</li>
          <li>
            {{ 'Event property without a translation' | translate }}:
            {{ 'c8y_FirmwareHint' | eventPropertyLabel }}
          </li>
        </ul>
        <p>{{ 'Functions in TypeScript' | translate }}</p>
        <ul>
          <li>{{ 'Data point label' | translate }}: {{ dataPointLabel }}</li>
          <li>{{ 'Event property' | translate }}: {{ eventProperty }}</li>
          <li>{{ 'Alarm property' | translate }}: {{ alarmProperty }}</li>
        </ul>
      </div>
    </div>
  `,
  imports: [
    CoreModule,
    DatapointLabelPipe,
    DatapointDescriptionPipe,
    DatapointUnitPipe,
    EventPropertyLabelPipe,
    AlarmPropertyLabelPipe,
  ],
})
export class TextTranslationContextIndicatorsComponent {
  private readonly translateService = inject(TranslateService);

  readonly dataPointLabel: string;
  readonly eventProperty: string;
  readonly alarmProperty: string;

  constructor() {
    // In a tenant, administrators register these entries in Administration > Localization.
    // The key is the text, followed by the context indicator in backticks.
    this.translateService.setTranslation(
      this.translateService.currentLang || this.translateService.defaultLang || 'en',
      {
        'Temperature`data point label`': 'Outside temperature',
        'Room sensor`data point description`': 'Sensor in the server room',
        'pieces`data point unit`': 'items',
        'c8y_ErrorCode`event property label`': 'Fault code',
        'c8y_OperatorName`alarm property label`': 'Shift operator',
      },
      true,
    );
    this.dataPointLabel = translateDatapointLabel('Temperature', this.translateService);
    this.eventProperty = translateEventPropertyLabel('c8y_ErrorCode', this.translateService);
    this.alarmProperty = translateAlarmPropertyLabel('c8y_OperatorName', this.translateService);
  }
}
