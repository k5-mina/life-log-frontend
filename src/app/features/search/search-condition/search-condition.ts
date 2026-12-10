import { Component, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatExpansionModule } from '@angular/material/expansion';

import { NoiseRecordSearchCondition } from '../../../models/noise-record-search-condition.model';

@Component({
  imports: [ReactiveFormsModule, MatExpansionModule],
  selector: 'app-search-condition',
  styleUrl: './search-condition.scss',
  templateUrl: './search-condition.html',
})
export class SearchCondition {
  readonly searchRequested = output<NoiseRecordSearchCondition>();

  searchCondition = new FormGroup({
    occurrenceDateFrom: new FormControl('', { nonNullable: true }),
    occurrenceDateTo: new FormControl('', { nonNullable: true }),
    occurrenceTimeFrom: new FormControl('', { nonNullable: true }),
    occurrenceTimeTo: new FormControl('', { nonNullable: true }),
    durationCategories: new FormControl<number[]>([], { nonNullable: true }),
    occurrenceSources: new FormControl<string[]>([], { nonNullable: true }),
    soundLevels: new FormControl<number[]>([], { nonNullable: true }),
    soundTypes: new FormControl<string[]>([], { nonNullable: true }),
  });

  // 検索条件部の表示状態を管理する変数
  readonly isExpanded = signal(true);

  // 継続時間選択肢
  readonly durationOptions = [
    { value: 1, label: '0～10分未満' },
    { value: 2, label: '10～20分未満' },
    { value: 3, label: '20～30分未満' },
    { value: 4, label: '30分以上' },
  ];
  // 発生源選択肢
  readonly sourceOptions = ['上の部屋', '隣の部屋', '同じ建物', '近所', 'その他'];
  // 音の大きさ選択肢
  readonly soundLevelOptions = [1, 2, 3, 4, 5];
  // 音の種類選択肢
  readonly soundTypeOptions = ['足音', '衝撃音', '物を引きずる音', '話し声', 'その他'];

  toggleExpanded(): void {
    this.isExpanded.update((value) => !value);
  }

  onDurationChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const durationCategories = this.searchCondition.controls.durationCategories;

    const values = durationCategories.value;
    const value = Number(input.value);

    if (input.checked) {
      durationCategories.setValue([...values, value]);
    } else {
      durationCategories.setValue(values.filter((v) => v !== value));
    }
  }

  onSourceChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const occurrenceSources = this.searchCondition.controls.occurrenceSources;

    const values = occurrenceSources.value;

    if (input.checked) {
      occurrenceSources.setValue([...values, input.value]);
    } else {
      occurrenceSources.setValue(values.filter((value) => value !== input.value));
    }
  }

  onSoundLevelChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const noiseLevels = this.searchCondition.controls.soundLevels;

    const values = noiseLevels.value;
    const value = Number(input.value);

    if (input.checked) {
      noiseLevels.setValue([...values, value]);
    } else {
      noiseLevels.setValue(values.filter((v) => v !== value));
    }
  }

  onSoundTypesChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const soundTypes = this.searchCondition.controls.soundTypes;

    const values = soundTypes.value;

    if (input.checked) {
      soundTypes.setValue([...values, input.value]);
    } else {
      soundTypes.setValue(values.filter((value) => value !== input.value));
    }
  }

  onSearch(): void {
    const value = this.searchCondition.getRawValue();

    const condition: NoiseRecordSearchCondition = {
      occurrenceDateFrom: value.occurrenceDateFrom || null,
      occurrenceDateTo: value.occurrenceDateTo || null,
      occurrenceTimeFrom: value.occurrenceTimeFrom || null,
      occurrenceTimeTo: value.occurrenceTimeTo || null,
      durationCategories: value.durationCategories,
      occurrenceSources: value.occurrenceSources,
      soundLevels: value.soundLevels,
      soundTypes: value.soundTypes,
    };

    this.searchRequested.emit(condition);
  }
}
