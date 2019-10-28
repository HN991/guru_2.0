import { Map } from 'immutable';
import { UUID } from 'angular2-uuid';

export class Lesson {

    _data: Map<string, any>;

    constructor(data: any = undefined) {
        data = data || { id: 0, name: '', uuid: UUID.UUID() };
        this._data = Map<string, any>(data);
    }

    get id() {
        return <number> this._data.get('id');
    }

    setId(value: number) {
        return new Lesson(this._data.set('id', value));
    }

    get name() {
        // console.log('Get', this._data);
        return <string> this._data.get('name');
    }

    setName(value: string) {
        return new Lesson(this._data.set('name', value));
    }

    get color() {
        return <string> this._data.get('icon');
    }

    setColor(value: string) {
        return new Lesson(this._data.set('icon', value));
    }

    get exam() {
        return <any> this._data.get('exam');
    }

    setExam(value: any) {
        return new Lesson(this._data.set('exam', value));
    }

    get shortnote() {
        return <number> this._data.get('shortnote');
    }

    setShortnote(value: number) {
        return new Lesson(this._data.set('shortnote', value));
    }

    get completion() {
        return <number> this._data.get('completion');
    }

    setCompletione(value: number) {
        return new Lesson(this._data.set('completion', value));
    }

    get textbook() {
        return <number> this._data.get('textbook');
    }

    setTextbook(value: number) {
        return new Lesson(this._data.set('textbook', value));
    }

    get marks() {
        return <number> this._data.get('marks');
    }

    setMarks(value: number) {
        return new Lesson(this._data.set('marks', value));
    }

    get knowledge() {
        return <number> this._data.get('knowledge');
    }

    setKnowledge(value: number) {
        return new Lesson(this._data.set('knowledge', value));
    }

    get knowledgeColor() {
        return <string> this._data.get('knowledgeColor') == undefined ? '#cccccc' : this._data.get('knowledgeColor');
    }

    setKnowledgeColor(value: string) {
        return new Lesson(this._data.set('knowledgeColor', value));
    }

    get activity() {
        return <boolean> this._data.get('activity');
    }

    setActivity(value: boolean) {
        return new Lesson(this._data.set('activity', value));
    }

    get hide() {
        return <boolean> this._data.get('hide');
    }

    setHide(value: boolean) {
        return new Lesson(this._data.set('hide', value));
    }

    get content() {
        return <Array<any>> this._data.get('content');
    }

    setContent(value: Array<any>) {
        return new Lesson(this._data.set('content', value));
    }

    get disabled() {
        return <boolean> this._data.get('disabled');
    }

    setDisabled(value: boolean) {
        return new Lesson(this._data.set('disabled', value));
    }

    setFree(value:boolean) {
        return new Lesson(this._data.set('free', value));
    }
    
    get free() {
        return <boolean> this._data.get('free');
    }

}
