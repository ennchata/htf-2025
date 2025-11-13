import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Expect, Quest } from '../../../types';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styles: ``
})
export class DashboardComponent implements OnInit {
  protected quest: Expect<Quest>;
  protected unsolvedCount: number = 0;

  constructor(private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.load();
  }

  protected load() {
    this.quest = undefined;
    this.http.get<Quest>("/api/quests").subscribe({
      next: (value) => { 
        this.quest = value;
        this.unsolvedCount = value.problems.filter((p) => !p.solved).length;
      },
      error: () => { this.quest = null; }
    });
  }

  protected createQuest() {
    this.http.post("/api/quests", null).subscribe({
      next: () => {
        this.load();
      },
      error: (err: HttpErrorResponse) => {
        alert(err.status);
        this.load();
      }
    });
  }

  protected completeQuest() {
    if (!confirm("Are you sure you want to conclude your quest?")) return;

    this.http.delete("/api/quests").subscribe({
      next: () => {
        this.load();
      },
      error: (err: HttpErrorResponse) => {
        alert(err.status);
        this.load();
      }
    });
  }
}
