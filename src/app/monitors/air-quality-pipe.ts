import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'airQuality',
})
export class AirQualityPipe implements PipeTransform {
  transform(value:number | null| undefined,mode:'value' | 'level'='value'): string {
    if(value === null || value=== undefined){
      return '– '
    }
    if(mode === 'value'){
     return `${value.toFixed(1)} µg/m³`
    }
    if(value<=30){
      return 'Good'
    }
    else if(value<=60){
      return 'Satisfactory'
    }
    else if(value<=90){
      return 'Moderate'
    }
    else if(value<=120){
      return 'Poor'
    }
    else{
      return 'Very poor'
    }
  }
}
