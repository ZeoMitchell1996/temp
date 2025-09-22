import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { log } from 'console';
import { sign } from 'crypto';

type itemType = {
  id: number;
  name: string;
}
@Component({
  selector: 'root-angular',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})


export class App {
  
  public login = signal(false);
  public datas = signal<itemType[]>([]);
  constructor(){
    this.datas.set([{id: 1, name: 'John'}, {id: 2, name: 'Jane'}, {id: 3, name: 'Jim'}, {id: 4, name: 'Jill'}, {id: 5, name: 'Jack'}, {id: 6, name: 'Jill'}, {id: 7, name: 'Jim'}, {id: 8, name: 'Jane'}, {id: 9, name: 'John'}]);
  }
  addData(){
    this.datas.update(prev => [...prev, {id: prev.length + 1, name: 'John'}]);
    console.log(this.datas());
  }
  
}
  