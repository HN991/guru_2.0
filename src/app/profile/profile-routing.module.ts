import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ProfileComponent } from './profile.component';
import { LeaderboardComponent } from './leaderboard/leaderboard.component';

const routes: Routes = [
  // { path: '', redirectTo: 'profile', pathMatch: 'full'},
  { path: '', component: ProfileComponent },
  { path: 'leaderboard',    component: LeaderboardComponent }
];

@NgModule({
  imports: [
    RouterModule.forChild(routes),
  ],
  exports: [RouterModule]
})
export class ProfileRoutingModule {}
