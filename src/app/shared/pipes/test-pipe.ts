import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'test'
})
export class TestPipe implements PipeTransform {
   transform(test : any[] , term: string):any[] {

     return test.filter((item)=>{return  item.title.toLowerCase() .includes(term.toLowerCase())})

}}
