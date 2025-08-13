export default class EventEmitter {
    constructor(){
        this.events = {};
    }
    on(event, callback){
        this.events[event] = this.events[event] || [];
        this.events[event].push(callback);
    }
    emit(event,...args){
        if(this.events[event]){
            this.events[event].forEach(fn => fn(...args));
        }
    }
}
