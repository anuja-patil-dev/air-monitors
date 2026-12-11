import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { MonitorsService } from '../service/monitors-service';
import { interval, Subject, takeUntil } from 'rxjs';
import { Monitor } from '../monitor.model';
import { AirQualityPipe } from '../air-quality-pipe';
import { DatePipe, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SummaryBar } from '../../shared/summary-bar/summary-bar';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [AirQualityPipe, DatePipe, NgClass, RouterLink, SummaryBar,ReactiveFormsModule],
  selector: 'app-list',
  styleUrl: './list.scss',
  templateUrl: './list.html',
})
export class List implements OnInit,OnDestroy {
  search=new FormControl('')
  constructor(private service:MonitorsService,private cdr:ChangeDetectorRef){}
  destroy$=new Subject<void>() 
  loading:boolean=false
  monitors:Monitor[]=[]
  filterd:Monitor[]=this.monitors
  geterror:string=''
    mode: 'value' | 'level' = 'value';
ngOnInit(): void {
  this.load()
  this.search.valueChanges.pipe(takeUntil(this.destroy$)).subscribe(()=>this.applyFilter())
  interval(20000).pipe(takeUntil(this.destroy$)).subscribe(()=>this.load())

}
applyFilter(){
 const searchValue = this.search.value?.toLowerCase().trim() || '';

  this.filterd = this.monitors.filter(v =>
    v.name?.toLowerCase().includes(searchValue) ||
    v.location?.toLowerCase().includes(searchValue)
  );
}
ngOnDestroy(): void {
  this.destroy$.next()
  this.destroy$.complete()
}
async load(){
this.loading=this.monitors.length===0
this.geterror=''
try{
 this.monitors=await this.service.getAll()
 this.applyFilter()
 this.loading=false

}
catch(geterror){
 
  this.geterror='Could not load monitors. Is the server running?'
  console.log(this.geterror)
}
finally{
  this.loading=false
   this.cdr.markForCheck()
}
}

}
