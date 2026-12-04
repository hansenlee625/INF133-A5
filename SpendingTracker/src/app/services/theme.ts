import { Injectable, signal } from '@angular/core';

@Injectable({providedIn: 'root'})
export class ThemeService{
    readonly darkState = signal(this.loadTheme());
    readonly isDark = this.darkState;
    
    constructor(){
        this.applyTheme(this.darkState());
    }
    
    private loadTheme():boolean{
        const savedTheme = localStorage.getItem("theme");
        if(savedTheme === "dark" || savedTheme === "light"){
            return savedTheme === "dark";
        }
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    
    private applyTheme(enabled:boolean):void{
        document.documentElement.classList.toggle("ion-palette-dark", enabled);
    }
    
    setDarkMode(enabled:boolean):void{
        if(enabled === this.darkState()) return; 
        this.darkState.set(enabled);
        localStorage.setItem('theme', enabled ? "dark" : "light");
        this.applyTheme(enabled);
    }
}
