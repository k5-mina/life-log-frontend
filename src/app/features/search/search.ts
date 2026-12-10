import { Component } from '@angular/core';
import { SearchCondition } from './search-condition/search-condition';
import { SearchResult } from './search-result/search-result';
import { NoiseRecordSearchCondition } from '../../models/noise-record-search-condition.model';

@Component({
  imports: [SearchCondition, SearchResult],
  selector: 'app-search',
  styleUrl: './search.scss',
  templateUrl: './search.html',
})
export class Search {
  onSearch(condition: NoiseRecordSearchCondition): void {
    console.log(condition);
  }
}
