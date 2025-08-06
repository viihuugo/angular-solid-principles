import { Directive, input } from "@angular/core";

@Directive()
export class WidgetBase {
    widget = input<string>()

    doSomething(): void {
        console.log('Something...');
    }
    
}