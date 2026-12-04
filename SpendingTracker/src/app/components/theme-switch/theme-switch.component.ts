import { Component } from '@angular/core';
import { IonIcon, IonToggle } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { sunnyOutline, moonOutline } from 'ionicons/icons';
import { ThemeService } from '../../services/theme';

@Component({
  selector: 'app-theme-switch',
  templateUrl: './theme-switch.component.html',
  styleUrls: ['./theme-switch.component.scss'],
  imports: [IonIcon, IonToggle],
})
export class ThemeSwitchComponent{
  constructor(readonly themeService: ThemeService){
    addIcons({moonOutline, sunnyOutline});
  }

  get isDark():boolean{
    return this.themeService.isDark();
  }
  
  setDarkMode(enabled:boolean):void{
    this.themeService.setDarkMode(enabled);
  } 
}
