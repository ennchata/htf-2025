import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Expect, Quest, QuestMission } from '../../../types';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mission',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './mission.component.html',
  styles: ``
})
export class MissionComponent implements OnInit {
  protected mission: Expect<QuestMission>;
  protected answer: string = "";
  protected disabled: boolean = false;

  constructor(private route: ActivatedRoute, private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.load(params.get("id") || "");
    })
  }

  protected load(id: string) {
    this.mission = undefined;
    this.disabled = false;
    this.http.get<QuestMission>(`/api/problems/mission/${id}`).subscribe({
      next: (value) => { this.mission = value; },
      error: () => { this.mission = null; }
    });
  }

  protected submit() {
    this.disabled = true;
    
    this.http.post<{ missionSolved: boolean, message: string }>(`/api/problems/mission/${this.mission!!.id}`, {
      solution: this.answer
    }).subscribe({
      next: (value) => {
        alert(value.message);
        if (value.missionSolved) {
          this.router.navigate(["/dashboard"]);
        } else {
          if (this.mission!!.remainingAttempts == "1") {
            this.router.navigate(["/dashboard"]);
          } else {
            this.load(this.mission!!.id);
          }
        }
      }
    })
  }
}
