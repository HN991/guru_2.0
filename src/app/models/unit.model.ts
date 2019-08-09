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

    get id() {
        return <number> this._data.get('id');
    }

    setId(value: number) {
        return new Unit(this._data.set('id', value));
    }

    get name() {
        // console.log('Get', this._data);
        return <string> this._data.get('name');
    }

    setName(value: string) {
        return new Unit(this._data.set('name', value));
    }

    get color() {
        return <string> this._data.get('color');
    }

    setColor(value: string) {
        return new Unit(this._data.set('color', value));
    }

    get knowledge() {
        return <number> this._data.get('knowledge');
    }

    setKnowledge(value: number) {
        return new Unit(this._data.set('knowledge', value));
    }

    get knowledgeColor() {
        return <string> this._data.get('knowledgeColor') == undefined ? '#cccccc' : this._data.get('knowledgeColor');
    }

    setKnowledgeColor(value: string) {
        return new Unit(this._data.set('knowledgeColor', value));
    }

    get complete() {
        return <boolean> this._data.get('complete');
    }

    setComplete(value: boolean) {
        return new Unit(this._data.set('complete', value));
    }

    get completeColor() {
        return <string> this._data.get('completeColor');
    }

    setCompleteColor(value: string) {
        return new Unit(this._data.set('completeColor', value));
    }

    get lessons() {
        return <List<Lesson>> this._data.get('lessons');
    }

    setLessons(value: List<Lesson>) {
        return new Unit(this._data.set('lessons', value));
    }

    setFree(value:boolean) {
        return new Unit(this._data.set('free', value));
    }

    get free() {
        return <boolean> this._data.get('free');
    }

    get price() {
        return <String> this._data.get('price');
    }

    get courseid() {
        return <String> this._data.get('courseid');
    }

    get period() {
        return <String> this._data.get('period');
    }
}
