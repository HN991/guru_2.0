import { Map } from 'immutable';
import { UUID } from 'angular2-uuid';
import { List } from 'immutable';
import { Lesson } from './lesson.model';

export class Unit {

    _data: Map<string, any>;

    constructor(data: any = undefined) {
        data = data || { id: 0, name: '', uuid: UUID.UUID() };
        this._data = Map<string, any>(data);
    }

    get id(){
        return <number> this._data.get('id');
    }

    setId(value: number) {
        return new Unit(this._data.set('id', value));
    }

    get name(){
        //console.log('Get', this._data);
        return <string> this._data.get('name');
    }

    setName(value: string) {
        return new Unit(this._data.set('name', value));
    }

    get color(){
        return <string> this._data.get('color');
    }

    setColor(value: string) {
        return new Unit(this._data.set('color', value));
    }

    get knowladge(){
        return <number> this._data.get('knowladge');
    }

    setKnowladge(value: number) {
        return new Unit(this._data.set('knowladge', value));
    }

    get knowladgeColor(){
        return <string> this._data.get('knowladgeColor');
    }

    setKnowladgeColor(value: string) {
        return new Unit(this._data.set('knowladgeColor', value));
    }

    get lessons(){
        return <List<Lesson>> this._data.get('lessons');
    }
    
    setLessons(value: List<Lesson>) {
        return new Unit(this._data.set('lessons', value));
    }

}
