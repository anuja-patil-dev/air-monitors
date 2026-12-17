import { Component, Input, input, OnChanges, SimpleChanges } from '@angular/core';
import { Monitor } from '../../monitors/monitor.model';
import { AirQualityPipe } from '../../monitors/air-quality-pipe';

@Component({
  imports: [AirQualityPipe],
  selector: 'app-summary-bar',
  styleUrl: './summary-bar.scss',
  templateUrl: './summary-bar.html',
})
export class SummaryBar implements OnChanges {
  @Input() monitors:Monitor[]=[]
  total:number=0
  online:number=0
  avrage:number |null=null
  ngOnChanges(changes: SimpleChanges): void {
    this.total=this.monitors.length;
    this.online=this.monitors.filter(i=>i.online).length
    const reading=this.monitors.map(m=>m.pm25).filter(v=>v!=null)
    this.avrage= reading.length ? reading.reduce((sum,v)=>sum+v,0)/reading.length : null
    
  }
}
