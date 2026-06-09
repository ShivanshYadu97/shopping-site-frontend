import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import {MatMenuModule} from '@angular/material/menu';
import { SharedModule } from './Module/shared/shared.module';
import { FeatureModule } from './Module/feature/feature.module';
import { AdminModule } from './Module/admin/admin.module';
import { FormsModule } from '@angular/forms';
import { AuthModule } from './Module/auth/auth.module';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, 
    MatIconModule, 
    MatButtonModule, 
    MatMenuModule,
    SharedModule, 
    FeatureModule, 
    AdminModule,
    FormsModule,
    AuthModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'ecommerce-angular1';
}
