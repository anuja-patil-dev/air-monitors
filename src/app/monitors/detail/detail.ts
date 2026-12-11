import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MonitorsService } from '../service/monitors-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Monitor } from '../monitor.model';
import { Card } from '../../shared/card/card';
import { DatePipe, NgClass } from '@angular/common';
import { AirQualityPipe } from '../air-quality-pipe';

@Component({
  imports: [Card, DatePipe, NgClass, AirQualityPipe, RouterLink],
  selector: 'app-detail',
  styleUrl: './detail.scss',
  templateUrl: './detail.html',
})
export class Detail implements OnInit {
  constructor(private service:MonitorsService,private route: ActivatedRoute,private cdr:ChangeDetectorRef,private router:Router){}
  notfound:boolean=false
  monitor!:Monitor
  error:string=''
  selectedId!:number
  loading:boolean=false
  deleteError:string=''
   async ngOnInit(): Promise<void> {
     const id = Number(this.route.snapshot.paramMap.get('id'));
     if(Number.isNaN(id)){
      this.notfound=true;
      return;
     }
     this.selectedId=id
     try{
      this.loading=true
      this.monitor=await this.service.getById(id)
      this.loading=false
     }
     catch{
      this.error='Monitor not present'
      this.notfound=true
     }
     finally{
      this.loading=false
      this.cdr.markForCheck()
     }
  }
  async Delete(){
    if(!confirm(`Delete ${this.monitor.name}`)){
      return
    }
    try{
     await this.service.delete(this.selectedId)
     this.router.navigate(['/monitors']);
    }
    catch{
      this.deleteError='delete error'
    }
    finally{
       this.cdr.markForCheck()
    }
  }
}
