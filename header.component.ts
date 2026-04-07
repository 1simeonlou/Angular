import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})

export class HeaderComponent implements OnInit{
  sname = "Testing";
  constructor(){ }

ngOnInit():void {
}
}

//If there is no constructor around export, you must do this

/**export class HeaderComponent implements OnInit{
  sname = "Testing";
  constructor(){ }

ngOnInit():void {
} */