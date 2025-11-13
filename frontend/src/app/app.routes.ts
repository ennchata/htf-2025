import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { MissionComponent } from './pages/mission/mission.component';
import { StatisticsComponent } from './pages/statistics/statistics.component';

export const routes: Routes = [
  { path: "dashboard", component: DashboardComponent },
  { path: "statistics", component: StatisticsComponent },
  { path: "mission/:id", component: MissionComponent },
  { path: "", pathMatch: "full", redirectTo: "/dashboard" },
  { path: "**", redirectTo: "/dashboard" }
];
