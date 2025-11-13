import { Component, OnInit } from '@angular/core';
import { Effect, Expect, StatisticsResponse } from '../../../types';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './statistics.component.html',
  styles: ``
})
export class StatisticsComponent implements OnInit {
  protected stats: Expect<StatisticsResponse>

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.http.get<StatisticsResponse>("/api/dashboard").subscribe({
      next: (value) => { 
        this.stats = value;
      },
      error: () => { this.stats = null; }
    });
  }

  protected reduceEffects(input: Effect[]): string {
    return input.map((i) => `${i.effectType} (${i.totalValue})`).join(", ");
  }
}
